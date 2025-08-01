import React from 'react';
import './ContactPage.css';

const ContactPage = ({ onBackClick }) => {
  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Hero Section */}
        <div className="contact-hero">
          <div className="hero-content">
            <h1 className="hero-title">
              Contact Us
            </h1>
            <p className="hero-subtitle">
              Get in Touch with Bharat Pulse
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="contact-section">
          <h2 className="section-title">Get in Touch</h2>
          <div className="contact-info-grid">
            <div className="contact-info-card">
              <h3 className="info-title">Email</h3>
              <p className="info-text">
                <a href="mailto:priyanshinegi001@gmail.com">priyanshinegi001@gmail.com</a>
              </p>
            </div>
            <div className="contact-info-card">
              <h3 className="info-title">LinkedIn</h3>
              <p className="info-text">
                <a href="https://www.linkedin.com/in/priyanshi-negi-7578ba249" target="_blank" rel="noopener noreferrer">
                  @priyanshi-negi-7578ba249
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage; 