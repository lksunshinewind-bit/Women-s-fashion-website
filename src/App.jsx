import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import QuickMenu from "./components/QuickMenu";
import TopButton from "./components/TopButton";
import Toast from "./components/Toast";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SearchResults from "./pages/SearchResults";
import CoordCollection from "./pages/CoordCollection";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<ProductList mode="new" />} />
          <Route path="/best" element={<ProductList mode="best" />} />
          <Route path="/category/:category" element={<ProductList mode="category" />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/coord/:key" element={<CoordCollection />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/search" element={<SearchResults />} />
        </Routes>
      </main>
      <Footer />
      <QuickMenu />
      <TopButton />
      <Toast />
    </>
  );
}

export default App;
