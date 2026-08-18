import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => load("dm_cart", []));
  const [wishlist, setWishlist] = useState(() => load("dm_wishlist", []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => load("dm_recent", []));
  const [toast, setToast] = useState(null);

  useEffect(() => localStorage.setItem("dm_cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("dm_wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem("dm_recent", JSON.stringify(recentlyViewed)), [recentlyViewed]);

  function showToast(message) {
    setToast(message);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(null), 2200);
  }

  function addToCart(product, option = {}) {
    const optKey = `${option.color || "기본"}/${option.size || "FREE"}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.optKey === optKey);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.optKey === optKey ? { ...i, qty: i.qty + (option.qty || 1) } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.salePrice || product.price,
          color: option.color || "기본",
          size: option.size || "FREE",
          optKey,
          qty: option.qty || 1,
          checked: true,
        },
      ];
    });
    showToast("장바구니에 담았습니다");
  }

  function updateCartQty(id, optKey, delta) {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id && i.optKey === optKey ? { ...i, qty: Math.max(1, i.qty + delta) } : i
      )
    );
  }

  function toggleCartChecked(id, optKey) {
    setCart((prev) =>
      prev.map((i) => (i.id === id && i.optKey === optKey ? { ...i, checked: !i.checked } : i))
    );
  }

  function removeFromCart(id, optKey) {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.optKey === optKey)));
  }

  function toggleWishlist(product) {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        showToast("찜 목록에서 제거했습니다");
        return prev.filter((p) => p.id !== product.id);
      }
      showToast("찜 목록에 추가했습니다");
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          salePrice: product.salePrice,
        },
      ];
    });
  }

  function isWished(id) {
    return wishlist.some((p) => p.id === id);
  }

  function addRecentlyViewed(product) {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [{ id: product.id, name: product.name, image: product.image }, ...filtered].slice(0, 5);
    });
  }

  const value = {
    cart,
    wishlist,
    recentlyViewed,
    toast,
    showToast,
    addToCart,
    updateCartQty,
    toggleCartChecked,
    removeFromCart,
    toggleWishlist,
    isWished,
    addRecentlyViewed,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
