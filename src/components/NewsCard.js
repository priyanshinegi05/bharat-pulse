// NewsCard.js
import React from 'react';

const NewsCard = ({ article, isFeatured }) => {

  // Generate small genre icon based on content
  const getGenreIcon = () => {
    const keywords = article.title.toLowerCase();
    
    if (keywords.includes('china') || keywords.includes('japan') || keywords.includes('asia')) {
      return { icon: '🌏', color: '#fef3c7', label: 'ASIA' };
    } else if (keywords.includes('usa') || keywords.includes('america') || keywords.includes('united states')) {
      return { icon: '🇺🇸', color: '#dbeafe', label: 'AMERICA' };
    } else if (keywords.includes('russia') || keywords.includes('ukraine')) {
      return { icon: '🇷🇺', color: '#fecaca', label: 'EUROPE' };
    } else if (keywords.includes('trade') || keywords.includes('economic') || keywords.includes('business')) {
      return { icon: '💰', color: '#dcfce7', label: 'TRADE' };
    } else if (keywords.includes('defense') || keywords.includes('military') || keywords.includes('security')) {
      return { icon: '🛡️', color: '#f3e8ff', label: 'DEFENSE' };
    } else if (keywords.includes('climate') || keywords.includes('environment')) {
      return { icon: '🌱', color: '#ccfbf1', label: 'CLIMATE' };
    } else if (keywords.includes('technology') || keywords.includes('digital') || keywords.includes('ai')) {
      return { icon: '🤖', color: '#fef7cd', label: 'TECH' };
    } else if (keywords.includes('un') || keywords.includes('g20') || keywords.includes('brics') || keywords.includes('quad')) {
      return { icon: '🏛️', color: '#e0e7ff', label: 'FORUM' };
    } else if (keywords.includes('mea') || keywords.includes('diplomacy') || keywords.includes('foreign')) {
      return { icon: '🌐', color: '#f3f4f6', label: 'DIPLOMACY' };
    }
    
    return { icon: '📰', color: '#f3f4f6', label: 'NEWS' };
  };

  const { icon, color, label } = getGenreIcon();

  return (
    <article className={`news-card ${isFeatured ? 'featured' : ''}`}>
      <div className="card-header">
        <div className="genre-icon" style={{ backgroundColor: color }}>
          <span className="icon">{icon}</span>
        </div>
        <div className="card-category">{label}</div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">
          <a href={article.link} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>
        
        {isFeatured && (
          <p className="card-description">
            {article.description.length > 120 
              ? `${article.description.substring(0, 120)}...` 
              : article.description}
          </p>
        )}
        
        <div className="card-meta">
          <span className="author">{article.source || 'Bharat Pulse'}</span>
          <time className="date">{new Date(article.pubDate).toLocaleDateString()}</time>
        </div>
      </div>
    </article>
  );
};



export default NewsCard;
