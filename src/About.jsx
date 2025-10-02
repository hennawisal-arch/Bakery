import React from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate(); // ✅ hook called inside component
  return (
    <section className="about">
      <h2>About Us</h2>
      <p>
        Welcome to <strong>Delicious Bakery</strong> 🍞🥐 — a family-owned bakery
        established in 2000. For over two decades, we’ve been crafting fresh,
        homemade breads, pastries, and cakes with high-quality ingredients and a
        whole lot of love.
      </p>

      {/* Mission */}
      <div className="about-section">
        <h3>✨ Our Mission</h3>
        <p>
          Our mission is simple: <em>to bring joy through every bite</em>.
          Whether it’s your morning coffee companion or a cake for life’s
          celebrations, we bake to make moments special.
        </p>
      </div>

      {/* Location + Map */}
      <div className="about-section">
        <h3>📍 Visit Us</h3>
        <p>123 Main Street, Abbottabad, Pakistan</p>
        <iframe
          title="Bakery Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13297.576!2d73.240!3d34.168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDEwJzA4LjAiTiA3M8KwMTQnMjQuMCJF!5e0!3m2!1sen!2s!4v1631010100000"
          width="100%"
          height="250"
          style={{ border: 0, borderRadius: "10px", marginTop: "10px" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* Timings */}
      <div className="about-section">
        <h3>⏰ Opening Hours</h3>
        <ul className="timings">
          <li>Monday – Friday: 8:00 AM – 9:00 PM</li>
          <li>Saturday: 9:00 AM – 10:00 PM</li>
          <li>Sunday: Closed</li>
        </ul>
      </div>

      {/* Order System */}
      <div className="about-section">
        <h3>🛒 Place an Order</h3>
        <p>
          Can’t make it to the bakery? No worries! Place your order online and
          we’ll have it ready for pickup or delivery.
        </p>
         <button className="cta-btn " onClick={() => navigate("/menu")}>
          Order Now
        </button>
      </div>

      {/* Branches */}
      <div className="about-section">
        <h3>🏬 Our Branches</h3>
        <ul>
          <li>Abbottabad – Main Street</li>
          <li>Islamabad – F-10 Markaz</li>
          <li>Rawalpindi – Saddar</li>
        </ul>
      </div>
    </section>
  );
};

export default About;
