import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          Plant<span className="logo-accent">AI</span>
        </Link>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
        <div className="navbar-actions">
          <button className="btn-icon"><Search size={18} /></button>
          <button className="btn-icon"><ShoppingBag size={18} /></button>
          <button className="btn-icon mobile-menu-btn"><Menu size={18} /></button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
