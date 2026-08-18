import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { ArrowIcon } from "./Icons";
import "./QuickMenu.css";

export default function QuickMenu() {
  const { recentlyViewed } = useShop();
  const [open, setOpen] = useState(true);

  if (recentlyViewed.length === 0) return null;

  return (
    <aside className={`quick-menu ${open ? "is-open" : "is-closed"}`}>
      <button className="quick-menu-toggle" onClick={() => setOpen((o) => !o)} aria-label="최근 본 상품 열기/닫기">
        <ArrowIcon direction={open ? "right" : "left"} />
      </button>
      <div className="quick-menu-panel">
        <h3>최근 본 상품</h3>
        <ul>
          {recentlyViewed.map((p) => (
            <li key={p.id}>
              <Link to={`/product/${p.id}`}>
                <img src={p.image} alt={p.name} />
                <span>{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
