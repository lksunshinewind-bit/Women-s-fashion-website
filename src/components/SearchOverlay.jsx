import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { products, POPULAR_KEYWORDS } from "../data/products";
import { SearchIcon, CloseIcon } from "./Icons";
import "./SearchOverlay.css";

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const suggestions =
    query.trim().length > 0
      ? products.filter((p) => p.name.includes(query.trim())).slice(0, 6)
      : [];

  function submit(term) {
    const q = (term ?? query).trim();
    if (!q) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <div className={`search-overlay ${open ? "is-open" : ""}`}>
      <div className="search-overlay-inner">
        <button className="search-close" onClick={onClose} aria-label="닫기">
          <CloseIcon />
        </button>
        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <SearchIcon />
          <input
            autoFocus={open}
            type="text"
            placeholder="찾고 싶은 상품을 검색해보세요"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        {suggestions.length > 0 && (
          <ul className="search-suggestions">
            {suggestions.map((p) => (
              <li key={p.id}>
                <button onClick={() => submit(p.name)}>{p.name}</button>
              </li>
            ))}
          </ul>
        )}

        <div className="search-popular">
          <h3>인기 검색어</h3>
          <ol>
            {POPULAR_KEYWORDS.map((kw, i) => (
              <li key={kw}>
                <button onClick={() => submit(kw)}>
                  <span>{i + 1}</span>
                  {kw}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
