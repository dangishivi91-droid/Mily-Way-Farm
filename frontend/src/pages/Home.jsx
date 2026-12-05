
import React from "react";
import "./Home.css";

const products = [
  {
    name: "Fresh Cow Milk",
    price: "₹60 / Litre",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
  },
  {
    name: "Buffalo Milk",
    price: "₹75 / Litre",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500"
  },
  {
    name: "Fresh Paneer",
    price: "₹100 / 250g",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
  },
  {
    name: "Pure Ghee",
    price: "₹550 / Litre",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT12NWOpClwMYxxe8g2Dv6gnhTchujRbR9kepv1sJRW1g&s"
  }
];

function Home() {
  return (
    <div className="milkora">

      {/* Navbar */}
      {/* <nav className="navbar">
        <h2>MILKY WAY<span>.</span></h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/products">Products</a>
          <a href="/subscription">Subscription</a>
          <a href="/contact">Contact</a>
        </div>

        <a href="/login" className="login-btn">Login</a>
      </nav> */}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">FRESH FROM OUR FARM</p>

          <h1>
            Pure Milk,<br />
            Pure Happiness.
          </h1>

          <p>
            Experience the goodness of fresh and
            natural dairy products delivered to your doorstep.
          </p>

          <a href="/products" className="primary-btn">
            Explore Products
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=900"
            alt="Cow on a green dairy farm"
          />
        </div>
      </section>

      {/* Products */}
      <section className="products-section">
        <p className="tagline">OUR PRODUCTS</p>
        <h2>Fresh From Our Farm</h2>

        <div className="product-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <a href="/products">View Product</a>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features">
        <h2>Why Choose MilkY WAY?</h2>

        <div className="feature-grid">
          <div>
            <h3>🥛 Fresh Milk</h3>
            <p>Fresh dairy products every day.</p>
          </div>

          <div>
            <h3>🌿 Natural Quality</h3>
            <p>Quality-focused dairy production.</p>
          </div>

          <div>
            <h3>🚚 Fast Delivery</h3>
            <p>Milk delivered to your doorstep.</p>
          </div>
        </div>
      </section>

      {/* Subscription */}
      <section className="subscription">
        <h2>Fresh Milk Every Morning!</h2>
        <p>Subscribe to our daily milk delivery service.</p>
        <a href="/subscription">Subscribe Now</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>MILKORA.</h2>
        <p>Pure Milk. Pure Love. Pure Quality.</p>
        <p>© 2026 MilkyWay Dairy Farm. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
