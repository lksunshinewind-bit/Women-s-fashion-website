import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { NAV } from "../data/nav";
import { useShop } from "../context/ShopContext";
import { SearchIcon, HeartIcon, CartIcon } from "./Icons";
import SearchOverlay from "./SearchOverlay";
import "./Header.css";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { cart, wishlist } = useShop();
  const navigate = useNavigate();

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            DEAR MONDAY
          </Link>

          <nav className="nav">
            <ul>
              {NAV.map((item) => (
                <li className="nav-item" key={item.label}>
                  <Link to={item.href} className="nav-link">
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="dropdown">
                      <ul>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link to={child.href}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-right">
            <Link to="/login" className="text-menu">
              로그인
            </Link>
            <Link to="/signup" className="text-menu">
              회원가입
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="검색"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>
            <button type="button" className="icon-text-btn" onClick={() => navigate("/cart")}>
              <CartIcon />
              <span>장바구니</span>
              {cart.length > 0 && <em className="badge-count">{cart.length}</em>}
            </button>
            <button type="button" className="icon-text-btn" onClick={() => navigate("/wishlist")}>
              <HeartIcon />
              <span>찜하기</span>
              {wishlist.length > 0 && <em className="badge-count">{wishlist.length}</em>}
            </button>
          </div>
        </div>
      </header>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
