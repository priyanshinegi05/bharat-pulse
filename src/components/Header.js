// Header.js
import React, { useState } from 'react';

const Header = ({ onAboutClick, onContactClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleAboutClick = () => {
    onAboutClick();
    setIsMenuOpen(false);
  };

  const handleContactClick = () => {
    onContactClick();
    setIsMenuOpen(false);
  };

  return (
    <header className="modern-header">
      {/* Subtle background pattern */}
      <div className="header-bg-pattern"></div>
      
      <div className="header-container">
        <div className="header-left">
          {/* About and Contact buttons on the left */}
          <div className="header-nav-buttons desktop-only">
            <button className="header-nav-btn" onClick={onAboutClick}>
              About
            </button>
            <button className="header-nav-btn" onClick={onContactClick}>
              Contact
            </button>
          </div>
          
          {/* Hamburger menu for mobile */}
          <div className="hamburger-menu">
            <button 
              className={`hamburger-btn ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
            
            {/* Mobile menu dropdown */}
            <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
              <button className="mobile-menu-btn" onClick={handleAboutClick}>
                About
              </button>
              <button className="mobile-menu-btn" onClick={handleContactClick}>
                Contact
              </button>
            </div>
          </div>
        </div>
        
        <div className="header-center">
          {/* Main title with enhanced styling */}
          <div className="title-section">
            <h1 className="site-title">
              <span className="title-icon">☸</span>
              <span className="title-text">Bharat Pulse</span>
            </h1>
            <p className="site-subtitle">India's Global Engagement Platform</p>
          </div>
          
          {/* Tagline with enhanced styling */}
          <div className="header-tagline">
            <span className="tagline-text">Vasudhaiva Kutumbakam • World is One Family</span>
          </div>
          
          {/* Mobile-only simplified tagline */}
          <div className="mobile-tagline">
            <span className="mobile-tagline-text">Vasudhaiva Kutumbakam • World is One Family</span>
          </div>
        </div>
        
        <div className="header-right">
          {/* Quick stats for desktop */}
          <div className="header-stats desktop-only">
            <div className="stat-item">
              <span className="stat-number">150+</span>
              <span className="stat-label">News Sources</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Countries</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle bottom border with gradient */}
      <div className="header-border"></div>
    </header>
  );
};

export default Header;