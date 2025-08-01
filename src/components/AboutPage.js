import React from 'react';
import './AboutPage.css';

const AboutPage = ({ onBackClick }) => {
  return (
    <div className="about-page">
      <div className="about-container">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="hero-content">
            <h1 className="hero-title">
              About Bharat Pulse
            </h1>
            <p className="hero-subtitle">
              Comprehensive insights into India's diplomatic landscape and global engagement
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="about-section">
          <h2 className="section-title">Our Mission</h2>
          <div className="mission-content">
            <div className="mission-text">
              <p>
                Bharat Pulse is dedicated to providing comprehensive, real-time insights into India's foreign policy, 
                diplomatic relations, and international affairs. We believe in the power of informed discourse and 
                the importance of understanding India's role in the global community.
              </p>
              <p>
                Our platform serves as a bridge between policymakers, researchers, journalists, and citizens, 
                offering a centralized hub for diplomatic analysis and information.
              </p>
            </div>
            <div className="mission-stats">
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Real-time Updates</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">150+</span>
                <span className="stat-label">News Sources</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Countries Covered</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="about-section">
          <h2 className="section-title">What We Offer</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3 className="feature-title">Real-time News Aggregation</h3>
              <p className="feature-description">
                Curated news from leading Indian and international sources, providing comprehensive coverage 
                of diplomatic events and foreign policy developments.
              </p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Interactive World Map</h3>
              <p className="feature-description">
                Visual representation of India's diplomatic relations, trade partnerships, and strategic 
                initiatives across the globe.
              </p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Analytics Dashboard</h3>
              <p className="feature-description">
                Data-driven insights into trade relations, diplomatic engagements, and strategic partnerships 
                with comprehensive metrics and trends.
              </p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Doctrines & Dreams</h3>
              <p className="feature-description">
                Historical timeline of India's key foreign policy doctrines and strategic initiatives, 
                from Nehruvian principles to contemporary approaches.
              </p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Advanced Search</h3>
              <p className="feature-description">
                Powerful search functionality to find specific news, topics, or diplomatic events 
                across our extensive database.
              </p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Mobile Responsive</h3>
              <p className="feature-description">
                Seamless experience across all devices, ensuring access to diplomatic insights 
                wherever you are.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="about-section">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3 className="value-title">Accuracy</h3>
              <p className="value-description">
                We prioritize factual, verified information from credible sources to ensure 
                reliable diplomatic insights.
              </p>
            </div>
            <div className="value-item">
              <h3 className="value-title">Timeliness</h3>
              <p className="value-description">
                Real-time updates and breaking news coverage to keep you informed of 
                the latest diplomatic developments.
              </p>
            </div>
            <div className="value-item">
              <h3 className="value-title">Inclusivity</h3>
              <p className="value-description">
                Embracing the principle of Vasudhaiva Kutumbakam, we promote understanding 
                and cooperation among nations.
              </p>
            </div>
            <div className="value-item">
              <h3 className="value-title">Transparency</h3>
              <p className="value-description">
                Clear sourcing, methodology, and open access to information for 
                informed public discourse.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="about-section contact-cta">
          <h2 className="section-title">Get in Touch</h2>
          <p className="cta-text">
            Have questions, suggestions, or want to collaborate? We'd love to hear from you!
          </p>
          <div className="founder-info">
            <h3 className="founder-title">Founder</h3>
            <p className="founder-name">Priyanshi Negi</p>
            <div className="founder-contact">
              <p className="contact-item">
                <strong>Email:</strong> <a href="mailto:priyanshinegi001@gmail.com">priyanshinegi001@gmail.com</a>
              </p>
              <p className="contact-item">
                <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/priyanshi-negi-7578ba249" target="_blank" rel="noopener noreferrer">@priyanshi-negi-7578ba249</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage; 