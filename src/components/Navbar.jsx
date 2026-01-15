import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaRocket, FaBars, FaTimes, FaUserShield } from 'react-icons/fa';
import SearchBar from './SearchBar';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <div className="logo-icon-wrapper">
            <FaRocket className="logo-icon" />
          </div>
          <div className="logo-text">
            <div className="logo-main">WebSieure</div>
            <div className="logo-sub">Source Code Store</div>
          </div>
        </Link>

        {/* Search Bar - Hidden on mobile */}
        <div className="navbar-search">
          <SearchBar />
        </div>

        {/* Desktop Nav Links */}
        <div className="navbar-right">
          <div className="nav-links">
            <Link to="/" className="nav-link">Khám phá</Link>
            <Link to="/#about" className="nav-link">Về chúng tôi</Link>
          </div>
          <button 
            className="btn btn-admin"
            onClick={() => navigate('/admin/login')}
          >
            <FaUserShield /> Admin
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="navbar-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="navbar-mobile-menu">
          <SearchBar />
          <div className="mobile-nav-links">
            <Link to="/" className="mobile-nav-link">Khám phá</Link>
            <Link to="/#about" className="mobile-nav-link">Về chúng tôi</Link>
            <button 
              className="btn btn-admin btn-block"
              onClick={() => {
                navigate('/admin/login');
                setIsMobileMenuOpen(false);
              }}
            >
              <FaUserShield /> Admin
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
