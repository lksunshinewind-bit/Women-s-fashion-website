import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products as ALL_PRODUCTS, getByCategory, getNewArrivals, getBestProducts } from "../data/products";
import { CloseIcon, ChevronDown } from "../components/Icons";
import "./ProductList.css";

const CATEGORY_LABEL = { outer: "OUTER", blouse: "BLOUSE / SHIRT", knit: "KNIT", dress: "DRESS" };
const PRICE_RANGES = [
  { key: "0-50000", label: "5만원 이하", test: (p) => p <= 50000 },
  { key: "50000-100000", label: "5~10만원", test: (p) => p > 50000 && p <= 100000 },
  { key: "100000-150000", label: "10~15만원", test: (p) => p > 100000 && p <= 150000 },
  { key: "150000-999999", label: "15만원 이상", test: (p) => p > 150000 },
];
const SIZE_OPTIONS = ["S", "M", "L"];
const COLOR_OPTIONS = ["Ivory", "Cream", "Beige", "Taupe", "Dusty Rose", "Charcoal", "Soft Brown", "Light Gray", "Navy"];
const PAGE_SIZE = 20;

export default function ProductList({ mode = "category" }) {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const sub = searchParams.get("sub");

  const [priceFilters, setPriceFilters] = useState([]);
  const [sizeFilters, setSizeFilters] = useState([]);
  const [colorFilters, setColorFilters] = useState([]);
  const [sort, setSort] = useState("recommend");
  const [page, setPage] = useState(1);

  const title =
    mode === "new" ? "신상품" : mode === "best" ? "베스트 상품" : CATEGORY_LABEL[category] || "상품";

  const baseList = useMemo(() => {
    if (mode === "new") return getNewArrivals().length ? cycleFill(getNewArrivals(), 20) : [];
    if (mode === "best") return cycleFill(getBestProducts(), 20);
    let list = getByCategory(category);
    if (sub) list = list.filter((p) => p.subcategory === sub);
    return cycleFill(list.length ? list : ALL_PRODUCTS, 20);
  }, [mode, category, sub]);

  function cycleFill(list, min) {
    if (list.length === 0 || list.length >= min) return list;
    const out = [...list];
    let i = 0;
    while (out.length < min) {
      out.push(list[i % list.length]);
      i++;
    }
    return out;
  }

  const filtered = useMemo(() => {
    let list = baseList;
    if (priceFilters.length) {
      const ranges = PRICE_RANGES.filter((r) => priceFilters.includes(r.key));
      list = list.filter((p) => ranges.some((r) => r.test(p.salePrice || p.price)));
    }
    if (colorFilters.length) {
      list = list.filter((p) => p.colors.some((c) => colorFilters.includes(c)));
    }
    if (sizeFilters.length) {
      list = list; // demo: all products share the same size run
    }
    const sorted = [...list];
    if (sort === "new") sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === "low") sorted.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    if (sort === "high") sorted.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    return sorted;
  }, [baseList, priceFilters, colorFilters, sizeFilters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function toggle(list, setList, value) {
    setPage(1);
    setList((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  }

  const chips = [
    ...priceFilters.map((k) => ({ type: "price", key: k, label: PRICE_RANGES.find((r) => r.key === k)?.label })),
    ...sizeFilters.map((k) => ({ type: "size", key: k, label: k })),
    ...colorFilters.map((k) => ({ type: "color", key: k, label: k })),
  ];

  function removeChip(chip) {
    if (chip.type === "price") setPriceFilters((p) => p.filter((v) => v !== chip.key));
    if (chip.type === "size") setSizeFilters((p) => p.filter((v) => v !== chip.key));
    if (chip.type === "color") setColorFilters((p) => p.filter((v) => v !== chip.key));
  }

  return (
    <div className="product-list-page">
      <div className="container">
        <h1 className="pl-title">{title}</h1>

        <div className="filter-bar">
          <div className="filter-group">
            <span className="filter-label">PRICE</span>
            {PRICE_RANGES.map((r) => (
              <button
                key={r.key}
                className={`filter-chip-btn ${priceFilters.includes(r.key) ? "is-active" : ""}`}
                onClick={() => toggle(priceFilters, setPriceFilters, r.key)}
              >
                {r.label}
              </button>
            ))}
          </div>
          <div className="filter-group">
            <span className="filter-label">SIZE</span>
            {SIZE_OPTIONS.map((s) => (
              <button
                key={s}
                className={`filter-chip-btn ${sizeFilters.includes(s) ? "is-active" : ""}`}
                onClick={() => toggle(sizeFilters, setSizeFilters, s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="filter-group">
            <span className="filter-label">COLOR</span>
            {COLOR_OPTIONS.map((c) => (
              <button
                key={c}
                className={`filter-chip-btn ${colorFilters.includes(c) ? "is-active" : ""}`}
                onClick={() => toggle(colorFilters, setColorFilters, c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-toolbar">
          <div className="active-chips">
            {chips.map((c) => (
              <span className="chip" key={`${c.type}-${c.key}`}>
                {c.label}
                <button onClick={() => removeChip(c)} aria-label="필터 해제">
                  <CloseIcon />
                </button>
              </span>
            ))}
          </div>
          <div className="sort-select-wrap">
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recommend">추천순</option>
              <option value="new">신상품순</option>
              <option value="low">낮은가격순</option>
              <option value="high">높은가격순</option>
            </select>
            <ChevronDown />
          </div>
        </div>

        <div className="product-grid pl-grid">
          {pageItems.map((p, i) => (
            <ProductCard key={`${p.id}-${i}`} product={p} />
          ))}
        </div>

        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            &lt;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={n === page ? "is-current" : ""} onClick={() => setPage(n)}>
              {n}
            </button>
          ))}
          <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
