import React, { useEffect, useState, useRef, useCallback } from 'react';
import './EAMSpeaks.css';

const EAMSpeaks = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [visibleCount, setVisibleCount] = useState(15); // Show 15 videos initially
  const [loadedVideos, setLoadedVideos] = useState(new Set());
  const observerRef = useRef();

  // Intersection Observer for lazy loading
  const videoRef = useCallback((node) => {
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const videoId = entry.target.dataset.videoId;
          setLoadedVideos(prev => new Set([...prev, videoId]));
        }
      });
    }, {
      rootMargin: '50px'
    });
    
    if (node) observerRef.current.observe(node);
  }, []);

  // Load all videos immediately for better UX
  useEffect(() => {
    if (videos.length > 0) {
      const allVideoIds = videos.map(video => video.id);
      setLoadedVideos(new Set(allVideoIds));
    }
  }, [videos]);

  const fetchVideos = async (token = '') => {
    if (token) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    
    try {
      const response = await fetch(
        token
          ? `http://localhost:5000/api/eam-speeches?pageToken=${token}`
          : `http://localhost:5000/api/eam-speeches`
      );

      const data = await response.json();
      const newVideos = Array.isArray(data.videos) ? data.videos : [];
      
      if (token) {
        setVideos(prev => [...prev, ...newVideos]);
      } else {
        setVideos(newVideos);
      }
      
      setNextPageToken(data.nextPageToken || null);
    } catch (err) {
      console.error('Failed to fetch EAM speeches:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchVideos();
    
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 15); // Load 15 more videos
  };

  const handleVideoClick = (videoId) => {
    // Open video in new tab
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  if (loading) {
    return (
      <div className="eam-speaks-container">
        <div className="loading-eam">
          <div className="loading-spinner"></div>
          <p>Loading diplomatic speeches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="eam-speaks-container">
      {videos.length === 0 ? (
        <div className="no-speeches">
          <p>📺 No speeches available at the moment</p>
        </div>
      ) : (
        <>
          <div className="videos-grid">
            {videos.slice(0, visibleCount).map((video, index) => (
              <div 
                key={video.id} 
                className="video-item" 
                style={{ animationDelay: `${index * 0.1}s` }}
                ref={videoRef}
                data-video-id={video.id}
              >
                <div className="video-wrapper" onClick={() => handleVideoClick(video.id)}>
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1&loading=lazy`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                  <div className="video-overlay">
                    <div className="play-button">▶️</div>
                  </div>
                </div>
                
                <div className="video-info">
                  <h3 className="video-title">{video.title}</h3>
                  
                  <div className="video-meta">
                    <div className="meta-item">
                      <span className="meta-icon">🗣️</span>
                      <span className="meta-text">{video.speaker}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">📅</span>
                      <span className="meta-text">
                        {new Date(video.publishedAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {videos.length > visibleCount && (
            <div className="load-more-container">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="load-more-button"
              >
                {loadingMore ? (
                  <>
                    <div className="loading-spinner-small"></div>
                    Loading more speeches...
                  </>
                ) : (
                  <>
                    <span className="button-icon">📺</span>
                    Load More Speeches ({videos.length - visibleCount} remaining)
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EAMSpeaks;
