import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { getProductById } from "../data/products";
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlist, addToCart } = useShop();
  const [addedId, setAddedId] = useState(null);

  function handleAdd(item) {
    const product = getProductById(item.id);
    addToCart(product || item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1500);
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1 className="pl-title">찜한 상품</h1>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <p>찜한 상품이 없습니다.</p>
            <Link to="/" className="btn btn-outline">
              쇼핑 계속하기
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((item) => (
              <div className="wishlist-card" key={item.id}>
                <Link to={`/product/${item.id}`} className="wishlist-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <p className="wishlist-name">{item.name}</p>
                <p className="wishlist-price">{(item.salePrice || item.price).toLocaleString("ko-KR")}원</p>
                <button
                  className={`btn btn-outline wishlist-add ${addedId === item.id ? "is-added" : ""}`}
                  onClick={() => handleAdd(item)}
                >
                  {addedId === item.id ? "담았습니다" : "장바구니 담기"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
