
import React, { useState } from "react";
import "./App.css";

import AboutUs from "./components/AboutUs";
import ProductList, {
  Navbar
} from "./components/ProductList";
import CartItem from "./components/CartItem";

function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");

  const handleGetStarted = () => {
    setShowProductList(true);
    setCurrentPage("plants");
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);

    if (page === "plants") {
      setShowProductList(true);
    }
  };

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {currentPage === "home" && (
        <>
          <section className="background-image">
            <div className="hero-content">
              <h1>Welcome to Paradise Nursery</h1>

              <p>
                Bring nature home with our beautiful collection
                of plants.
              </p>

              <button
                className="get-started-button"
                onClick={handleGetStarted}
              >
                Get Started
              </button>
            </div>
          </section>

          <AboutUs />
        </>
      )}

      {currentPage === "plants" && showProductList && (
        <ProductList />
      )}

      {currentPage === "cart" && (
        <CartItem
          onContinueShopping={() => handleNavigate("plants")}
        />
      )}

      <footer className="footer">
        <p>© 2026 Paradise Nursery. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
