import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products, getNewArrivals } from "../data/products";
import "./SearchResults.css";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const results = q ? products.filter((p) => p.name.includes(q)) : [];

  return (
    <div className="search-results-page">
      <div className="container">
        {results.length > 0 ? (
          <>
            <h1 className="pl-title">
              “{q}” 검색 결과 {results.length}개
            </h1>
            <div className="product-grid">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        ) : (
          <div className="search-empty">
            <p className="search-empty-msg">검색 결과가 없습니다.</p>
            <h2 className="section-title">추천 상품</h2>
            <div className="product-grid">
              {getNewArrivals()
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
