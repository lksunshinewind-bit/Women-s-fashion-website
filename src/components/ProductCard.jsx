import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { HeartIcon } from "./Icons";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { toggleWishlist, isWished } = useShop();
  const wished = isWished(product.id);

  return (
    <article className="product-card">
      <div className="product-card-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <div className="badges">
          {product.isNew && <span className="badge badge-new">NEW</span>}
          {product.isBest && <span className="badge badge-best">BEST</span>}
          {product.isSale && <span className="badge badge-sale">SALE</span>}
        </div>
        <button
          type="button"
          className={`wish-btn ${wished ? "is-wished" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label="찜하기"
        >
          <HeartIcon filled={wished} />
        </button>
      </div>
      <Link to={`/product/${product.id}`} className="product-card-info">
        <p className="product-name">{product.name}</p>
        <div className="product-price">
          {product.salePrice ? (
            <>
              <span className="price-original">{product.priceLabel}원</span>
              <span className="price-sale">{product.salePriceLabel}원</span>
            </>
          ) : (
            <span className="price-only">{product.priceLabel}원</span>
          )}
        </div>
      </Link>
    </article>
  );
}
