import React from 'react';
import { Link } from 'react-router-dom';
import './App.css';

const Header = () => {
  return (
    
    <header className="header ">
      <h1 className="logo">Delicious Bakery</h1>
      <img className='logo-img' src="/images/1.jpg" alt="" />
      <nav>
        <ul className="nav-links ">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  
  );
};

export default Header;