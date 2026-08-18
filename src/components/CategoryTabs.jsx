import { useState } from "react";
import ProductCard from "./ProductCard";
import { getByCategory } from "../data/products";
import useScrollReveal from "../hooks/useScrollReveal";
import "./CategoryTabs.css";

const TABS = [
  { key: "outer", label: "OUTER" },
  { key: "blouse", label: "BLOUSE / SHIRT" },
  { key: "knit", label: "KNIT" },
  { key: "dress", label: "DRESS" },
];

export default function CategoryTabs() {
  const [active, setActive] = useState("outer");
  const ref = useScrollReveal();
  const items = getByCategory(active).slice(0, 4);

  return (
    <section className="cat-tabs fade-in-up" ref={ref}>
      <div className="container">
        <h2 className="section-title">카테고리별 추천상품</h2>
        <div className="tab-bar">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`tab-btn ${active === t.key ? "is-active" : ""}`}
              onClick={() => setActive(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="product-grid" key={active}>
          {items.map((p) => (
            <div className="tab-fade-item" key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
