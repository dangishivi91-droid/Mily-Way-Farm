
import React from "react";
import "./About.css";

function About() {
  return (

    
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div>
          <p className="about-tag">ABOUT OUR FARM</p>
          <h1>Bringing Freshness <br /> From Farm to Home</h1>
          <p>
            At MilkY WAY, we believe that healthy living starts
            with fresh milk and natural dairy products.
            Our goal is to deliver quality and freshness
            to every home.
          </p>
        </div>

        <div className="about-hero-image">
          <img
            src="https://png.pngtree.com/png-clipart/20250309/original/pngtree-holstein-cow-png-image_20610191.png"
            alt="Cow on a dairy farm"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800"
            alt="Green dairy farm"
          />
        </div>

        <div className="story-content">
          <p className="about-tag">OUR STORY</p>
          <h2>More Than Just Milk</h2>
          <p>
            Milkora is built on a simple idea: to make
            fresh and quality dairy products accessible
            to everyone.
          </p>
          <p>
            From fresh milk to delicious paneer and pure
            ghee, we focus on quality, freshness and
            customer satisfaction.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <span>🎯</span>
          <h2>Our Mission</h2>
          <p>
            To provide fresh, hygienic and quality dairy
            products to every customer.
          </p>
        </div>

        <div className="mission-card">
          <span>🌱</span>
          <h2>Our Vision</h2>
          <p>
            To become a trusted dairy brand known for
            freshness, quality and customer care.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-choose">
        <p className="about-tag">WHY MILKORA</p>
        <h2>Why Choose Us?</h2>

        <div className="choose-grid">
          <div className="choose-card">
            <span>🥛</span>
            <h3>Fresh Products</h3>
            <p>Fresh dairy products for your everyday needs.</p>
          </div>

          <div className="choose-card">
            <span>🌿</span>
            <h3>Quality Focus</h3>
            <p>We focus on quality and hygiene.</p>
          </div>

          <div className="choose-card">
            <span>🚚</span>
            <h3>Home Delivery</h3>
            <p>Convenient delivery right to your doorstep.</p>
          </div>

          <div className="choose-card">
            <span>❤️</span>
            <h3>Customer Care</h3>
            <p>Your satisfaction is our priority.</p>
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="about-banner">
        <h2>Pure Milk. Pure Love. Pure Quality.</h2>
        <p>Choose Milkora for freshness every day.</p>
        <a href="/products">Explore Our Products</a>
      </section>

    </div>
  );
}

export default About;
