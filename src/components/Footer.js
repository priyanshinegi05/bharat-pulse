import React from 'react';
import './Footer.css';

const Footer = ({ onAboutClick, onContactClick, onPrivacyClick, onTermsClick }) => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    'News Sources': [
      { name: 'The Hindu', url: 'https://www.thehindu.com/news/national/' },
      { name: 'Indian Express', url: 'https://indianexpress.com/section/india/' },
      { name: 'Hindustan Times', url: 'https://www.hindustantimes.com/india-news' },
      { name: 'The Wire', url: 'https://thewire.in/category/india' }
    ],
    'Platform': [
      { name: 'About Bharat Pulse', url: '#about', onClick: onAboutClick },
      { name: 'Privacy Policy', url: '#privacy', onClick: onPrivacyClick },
      { name: 'Terms of Service', url: '#terms', onClick: onTermsClick },
      { name: 'Contact Us', url: '#contact', onClick: onContactClick }
    ]
  };

  return (
    <footer className="bharat-footer">
      <div className="footer-content">
        {/* Main Footer Section */}
        <div className="footer-main">
          {/* Brand Section */}
          <div className="footer-brand">
            <h3 className="footer-title">
              <span className="footer-icon">🇮🇳</span>
              Bharat Pulse
            </h3>
            <p className="footer-tagline">
              India's Global Engagement Platform
            </p>
            <p className="footer-description">
              Real-time news aggregation and analysis of India's foreign policy and international relations.
            </p>
          </div>

          {/* Links Sections */}
          <div className="footer-links">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-section">
                <h4 className="footer-section-title">{category}</h4>
                <ul className="footer-link-list">
                  {links.map((link, index) => (
                    <li key={index}>
                      {link.onClick ? (
                        <button 
                          className="footer-link"
                          onClick={link.onClick}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}
                        >
                          {link.name}
                        </button>
                      ) : (
                        <a 
                          href={link.url} 
                          className="footer-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <div className="footer-info">
            <p className="copyright">
              © {currentYear} Bharat Pulse. All rights reserved.
            </p>
            <p className="footer-quote">
              "The world is one family" - Vasudhaiva Kutumbakam
            </p>
          </div>
        </div>
      </div>
      
      {/* Decorative Footer Element */}
      <div className="footer-decoration">
        <div className="decoration-line"></div>
        <div className="decoration-pattern">
          <span>✦</span>
          <span>🕉️</span>
          <span>✦</span>
        </div>
        <div className="decoration-line"></div>
      </div>
    </footer>
  );
};

export default Footer; 