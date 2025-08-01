import React, { useState } from 'react';
import Header from './components/Header';
import NewsFeed from './components/NewsFeed';
import DoctrinesDreams from './components/DoctrinesDreams';
import EAMSpeaks from './components/EAMSpeaks';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';

import EngagementDashboard from './components/EngagementDashboard';
import BharatDiplomaticHighlights from './components/BharatDiplomaticHighlights';
import Footer from './components/Footer';
import './App.css';

const SECTIONS = [
  { id: 'news', label: 'LATEST', component: NewsFeed },
  { id: 'dashboard', label: 'ANALYTICS', component: EngagementDashboard },
  { id: 'highlights', label: 'BHARAT', component: BharatDiplomaticHighlights },
  { id: 'doctrines', label: 'POLICY', component: DoctrinesDreams },
  { id: 'EAM', label: 'VIDEOS', component: EAMSpeaks },
];

const PAGES = {
  about: AboutPage,
  contact: ContactPage,
  privacy: PrivacyPolicy,
  terms: TermsOfService
};

function App() {
  const [activeSection, setActiveSection] = useState('news');
  const [currentPage, setCurrentPage] = useState(null);
  
  const ActiveComponent = SECTIONS.find(section => section.id === activeSection)?.component;
  const CurrentPage = currentPage ? PAGES[currentPage] : null;

  const handlePageNavigation = (page) => {
    setCurrentPage(page);
    setActiveSection(null);
  };

  const handleSectionNavigation = (section) => {
    setActiveSection(section);
    setCurrentPage(null);
  };

  return (
    <div className="app-container">
      <Header 
        onAboutClick={() => handlePageNavigation('about')} 
        onContactClick={() => handlePageNavigation('contact')}
      />
      
      <nav className="nav-bar" role="navigation" aria-label="Primary navigation">
        {SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => handleSectionNavigation(id)}
            className={`nav-button ${activeSection === id ? 'active' : ''}`}
            aria-current={activeSection === id ? 'page' : undefined}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className="main-content">
        {CurrentPage ? (
          <CurrentPage onBackClick={() => handleSectionNavigation('news')} />
        ) : ActiveComponent ? (
          <ActiveComponent />
        ) : (
          <p className="text-center">Section not found</p>
        )}
      </main>
      
      <Footer 
        onAboutClick={() => handlePageNavigation('about')} 
        onContactClick={() => handlePageNavigation('contact')}
        onPrivacyClick={() => handlePageNavigation('privacy')}
        onTermsClick={() => handlePageNavigation('terms')}
      />
    </div>
  );
}

export default App;
