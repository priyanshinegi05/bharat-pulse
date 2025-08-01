import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NewsCard from './NewsCard';

const NewsFeed = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalArticles, setTotalArticles] = useState(0);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [displayedArticles, setDisplayedArticles] = useState(15);

  // Enhanced search functionality
  const handleSearch = (query) => {
    setSearchQuery(query);
    setShowSearchResults(query.length > 0);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSearchResults(false);
  };

  // Get search results for dropdown
  const searchResults = articles.filter((article) => {
    const q = searchQuery.toLowerCase();
    return (
      article.title.toLowerCase().includes(q) ||
      article.description.toLowerCase().includes(q)
    );
  }).slice(0, 5); // Show top 5 results in dropdown

  // Debug: Log search results to see if articles have links
  if (searchQuery && searchResults.length > 0) {
    console.log('Search results:', searchResults.map(article => ({
      title: article.title,
      link: article.link,
      hasLink: !!article.link,
      fullArticle: article
    })));
  }

  const filteredArticles = articles
    .filter((article) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q);

      const notNoise = !/breaking|announces|launches|signs agreement/i.test(
        article.title
      );

      return matchesSearch && notNoise;
    })
    .sort((a, b) => {
      // Sort by relevance (exact matches first, then partial matches)
      const q = searchQuery.toLowerCase();
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      
      const aExactMatch = aTitle.includes(q);
      const bExactMatch = bTitle.includes(q);
      
      if (aExactMatch && !bExactMatch) return -1;
      if (!aExactMatch && bExactMatch) return 1;
      
      return new Date(b.pubDate) - new Date(a.pubDate);
    });

  // Handle opening news article
  const openNewsArticle = (article) => {
    console.log('Opening article:', article.title, article.link);
    if (article.link) {
      window.open(article.link, '_blank', 'noopener,noreferrer');
    } else {
      console.error('No link found for article:', article);
    }
  };

  const fetchNews = async (page = 1, append = false) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/news?page=${page}&limit=50`);
      
      if (append) {
        setArticles(prev => [...prev, ...res.data.articles]);
      } else {
        setArticles(res.data.articles);
        setDisplayedArticles(15); // Reset to show only 15 initially
      }
      
      setCurrentPage(res.data.pagination.currentPage);
      setHasMore(res.data.pagination.hasMore);
      setTotalArticles(res.data.pagination.totalArticles);
      
    } catch (err) {
      setError('Failed to load news. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchNews(1, false);
  }, []);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    
    setLoadingMore(true);
    await fetchNews(currentPage + 1, true);
  };

  const loadMoreDisplayed = () => {
    setDisplayedArticles(prev => prev + 15);
  };



  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading latest news...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="empty-container">
        <p>No news found.</p>
      </div>
    );
  }

  // Get featured articles for the grid layout (first 6)
  const featuredArticles = filteredArticles.slice(0, 6);
  const remainingArticles = filteredArticles.slice(6, displayedArticles);

  return (
    <div className="news-feed">
             {/* Search Bar */}
       <div className="search-bar">
         <div className="search-input-container">
           <input
             type="text"
             placeholder="Search news..."
             value={searchQuery}
             onChange={(e) => handleSearch(e.target.value)}
             onFocus={() => setShowSearchResults(true)}
             onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
           />
           {searchQuery && (
             <button
               className="clear-search-input-btn"
               onClick={clearSearch}
               type="button"
               aria-label="Clear search"
             >
               ✕
             </button>
           )}
         </div>
        {showSearchResults && searchQuery && (
          <div className="search-results">
            {searchResults.length > 0 ? (
              searchResults.map((article, index) => (
                <div
                  key={`search-result-${index}`}
                  className="search-result-item"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.nativeEvent.stopImmediatePropagation();
                    console.log('Clicked article:', article.title, 'Link:', article.link);
                    if (article.link) {
                      window.open(article.link, '_blank', 'noopener,noreferrer');
                    } else {
                      console.error('No link found for article:', article);
                    }
                    setShowSearchResults(false);
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                  }}
                  onTouchStart={(e) => {
                    e.preventDefault();
                  }}
                  style={{ cursor: 'pointer' }}
                >
                                     <div 
                     style={{ cursor: 'pointer' }}
                     onClick={(e) => {
                       e.preventDefault();
                       e.stopPropagation();
                       e.nativeEvent.stopImmediatePropagation();
                       console.log('Text clicked for:', article.title, 'Link:', article.link);
                       if (article.link) {
                         window.open(article.link, '_blank', 'noopener,noreferrer');
                       } else {
                         console.error('No link found for article:', article);
                       }
                       setShowSearchResults(false);
                     }}
                   >
                     <strong>{article.title}</strong>
                     <p>{article.description}</p>
                     <small className="search-result-link">Click to open article</small>
                   </div>
                </div>
              ))
            ) : (
              <div className="search-result-item">No results found.</div>
            )}
            {searchQuery && (
              <button className="clear-search-btn" onClick={clearSearch}>
                Clear Search
              </button>
            )}
          </div>
        )}
      </div>

      {/* Featured Grid Layout */}
      <div className="news-grid">
                 {featuredArticles.map((article, index) => (
           <NewsCard
             key={`${article.title}-${index}`}
             article={article}
             isFeatured={index < 3}
           />
         ))}
      </div>

      {/* Remaining Articles */}
      {remainingArticles.length > 0 && (
        <div className="remaining-articles">
          <h3 className="section-title">More News</h3>
          <div className="articles-list">
            {remainingArticles.map((article, index) => (
              <div key={`${article.title}-${index}`} className="article-item">
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="article-link"
                >
                  <h4 className="article-title">{article.title}</h4>
                  <p className="article-description">{article.description}</p>
                  <div className="article-meta">
                    <time className="article-date">
                      {new Date(article.pubDate).toLocaleDateString()}
                    </time>
                    
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Load More Button */}
      {filteredArticles.length > displayedArticles && (
        <div className="load-more-container">
          <button
            onClick={loadMoreDisplayed}
            disabled={loadingMore}
            className="load-more-btn"
          >
            {loadingMore ? (
              <>
                <div className="loading-spinner-small"></div>
                Loading more news...
              </>
            ) : (
              <>
                <span>📰</span>
                Load More News
              </>
            )}
          </button>
          <p className="load-more-info">
            Showing {Math.min(displayedArticles, filteredArticles.length)} of {filteredArticles.length} articles
          </p>
        </div>
      )}

      {/* Load More from API Button */}
      {hasMore && displayedArticles >= filteredArticles.length && (
        <div className="load-more-container">
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className="load-more-btn"
          >
            {loadingMore ? (
              <>
                <div className="loading-spinner-small"></div>
                Loading more news...
              </>
            ) : (
              <>
                <span>📰</span>
                Load More from Server
              </>
            )}
          </button>
          <p className="load-more-info">
            Showing {articles.length} of {totalArticles} articles
          </p>
        </div>
      )}

      {/* No More Articles */}
      {!hasMore && articles.length > 0 && (
        <div className="no-more-container">
          <p>🎉 You've reached the end! All {totalArticles} articles loaded.</p>
        </div>
      )}
    </div>
  );
};



export default NewsFeed;
