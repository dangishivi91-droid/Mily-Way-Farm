import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    const query = search.trim();
    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
    }
  }

  return (
    <nav className="navbar">
      <h2>
        MILKY WAY<span>.</span>
      </h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/products">Products</a>
        <a href="/subscription">Subscription</a>
        <a href="/contact">Contact</a>
      </div>

      <form className="nav-search" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search products..."
          aria-label="Search products"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button type="submit" aria-label="Search">
          🔍
        </button>
      </form>

      <a href="/login" className="logout-btn">
        Logout
      </a>
    </nav>
  );
}