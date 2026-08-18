import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import useScrollReveal from "../hooks/useScrollReveal";
import "./ProductSection.css";

export default function ProductSection({ title, subtitle, products, background, viewAllHref }) {
  const ref = useScrollReveal();

  return (
    <section
      className={`product-section fade-in-up ${background === "ivory" ? "bg-ivory" : "bg-white"}`}
      ref={ref}
    >
      <div className="container">
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {viewAllHref && (
          <div className="section-more">
            <Link to={viewAllHref} className="btn btn-outline">
              전체보기
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
