import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Leaf, ShoppingCart, House, Sprout } from "lucide-react";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const items = useSelector((state) => state.cart.items);

  const cartCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const goToPlants = () => {
    setPage("products");
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand" onClick={() => setPage("home")}>
          <Leaf size={28} />
          <span>Paradise Nursery</span>
        </div>

        <nav>
          <button onClick={() => setPage("home")}>
            <House size={17} /> Home
          </button>

          <button onClick={goToPlants}>
            <Sprout size={17} /> Plants
          </button>

          <button onClick={() => setPage("cart")} className="nav-cart">
            <ShoppingCart size={18} /> Cart
            <span className="cart-count">{cartCount}</span>
          </button>
        </nav>
      </header>

      {page === "home" && (
        <>
          <main className="hero">
            <div className="hero-content">
              <span className="eyebrow">BRING NATURE HOME</span>
              <h1>Make Your Home a Little Greener</h1>
              <p>
                Discover beautiful indoor, aromatic and medicinal plants
                for a happier and healthier living space.
              </p>
              <button className="primary-button" onClick={goToPlants}>
                Explore Plants
              </button>
            </div>
          </main>

          <AboutUs />

          <div className="home-products">
            <ProductList />
          </div>
        </>
      )}

      {page === "products" && <ProductList />}

      {page === "cart" && (
        <>
          <CartItem />
          <div className="continue-shopping">
            <button className="primary-button" onClick={goToPlants}>
              Continue Shopping
            </button>
          </div>
        </>
      )}

      <footer>
        <div className="footer-brand">
          <Leaf size={22} /> Paradise Nursery
        </div>
        <p>Growing happiness, one plant at a time.</p>
        <p>© 2026 Paradise Nursery Shopping Application</p>
      </footer>
    </div>
  );
}

export default App;