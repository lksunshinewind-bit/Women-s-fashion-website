import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { MinusIcon, PlusIcon, CloseIcon } from "../components/Icons";
import "./Cart.css";

export default function Cart() {
  const { cart, updateCartQty, toggleCartChecked, removeFromCart } = useShop();

  const checkedItems = cart.filter((i) => i.checked);
  const selectedTotal = checkedItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const allTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="pl-title">장바구니</h1>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>장바구니가 비어 있습니다.</p>
            <Link to="/" className="btn btn-outline">
              쇼핑 계속하기
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-row" key={item.id + item.optKey}>
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleCartChecked(item.id, item.optKey)}
                  />
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-option">
                      {item.color} / {item.size}
                    </p>
                  </div>
                  <div className="qty-control">
                    <button onClick={() => updateCartQty(item.id, item.optKey, -1)} aria-label="수량 감소">
                      <MinusIcon />
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateCartQty(item.id, item.optKey, 1)} aria-label="수량 증가">
                      <PlusIcon />
                    </button>
                  </div>
                  <div className="cart-item-price">{(item.price * item.qty).toLocaleString("ko-KR")}원</div>
                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(item.id, item.optKey)}
                    aria-label="삭제"
                  >
                    <CloseIcon />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div>
                <span>선택 상품 금액</span>
                <strong>{selectedTotal.toLocaleString("ko-KR")}원</strong>
              </div>
              <div>
                <span>전체 상품 금액</span>
                <strong>{allTotal.toLocaleString("ko-KR")}원</strong>
              </div>
            </div>

            <div className="cart-actions">
              <button className="btn btn-outline">선택상품 주문</button>
              <button className="btn btn-primary">전체상품 주문</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
