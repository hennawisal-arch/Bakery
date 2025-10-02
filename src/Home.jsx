import React from "react";
import "./App.css";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <section className="home">
      {/* Hero Section */}
      <div className="hero">
        <h1>🥐 Delicious Bakery</h1>
        <p>Freshly baked every day, with love and passion.</p>
       <Link to="/menu" className="cta-btn">
          Explore Menu
        </Link>
      </div>

      {/* Featured Section */}
      <div className="featured">
        <h2>✨ Featured Items</h2>
        <div className="featured-grid">
          <div className="featured-item">
            <img src="/images/2.jpg" alt="Croissant" />
            <h3>Croissants</h3>
            <p>Flaky, buttery, and baked to golden perfection.</p>
          </div>
          <div className="featured-item">
            <img src="/images/3.jpg" alt="Cake" />
            <h3>Cakes</h3>
            <p>Celebrate every moment with our rich, moist cakes.</p>
          </div>
          <div className="featured-item">
            <img src="/images/4.jpg" alt="Bread" />
            <h3>Breads</h3>
            <p>From classic sourdough to soft sandwich loaves.</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="about">
        <h2>💛 Why Choose Us?</h2>
        <p>
          At <strong>Delicious Bakery</strong>, we believe in quality, tradition,
          and taste. Our bakers use only the finest ingredients to create
          mouth-watering treats that bring people together.
        </p>
      </div>
    </section>
  );
};

export default Home;
