import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import ProductDetails from "./components/ProductDetails";
import Admin from "./components/admin";
import Checkout from "./components/Checkout";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);

  // fetch products
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // scroll lock
  useEffect(() => {
    document.body.style.overflow = showCart ? "hidden" : "auto";
  }, [showCart]);

  // filter + search
  const filtered = products.filter((p) => {
    const matchCategory =
      filter === "All" ||
      (p.form &&
        p.form.toLowerCase() === filter.toLowerCase());

    const matchSearch =
      p.name &&
      p.name.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="app">
      <Navbar
        toggleCart={() => setShowCart(!showCart)}
        setSearch={setSearch}
      />

      {/* Cart */}
      {showCart && (
        <Cart closeCart={() => setShowCart(false)} />
      )}

      <Routes>
        {/* 🟢 REAL HOME */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Categories setFilter={setFilter} />

              <h2 className="title">Our Products</h2>

              <div className="grid">
                {filtered.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            </>
          }
        />

        {/* PRODUCT */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* ADMIN */}
        <Route path="/admin" element={<Admin />} />

        {/* CHECKOUT */}
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </div>
  );
}

export default App;