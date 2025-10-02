import React from 'react';
import './App.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; 2025 Delicious Bakery. All rights reserved.</p>
      <p>Contact: info@bakery.com | (123) 456-7890</p>
      <div className="social-links">
        <a href="https://facebook.com">Facebook</a> |
        <a href="https://instagram.com">Instagram</a>
      </div>
    </footer>
  );
};

export default Footer;