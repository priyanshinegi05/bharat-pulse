const functions = require('firebase-functions');
const express = require('express');
const cors = require('cors');
const path = require('path');

// Import your existing routes
const newsRoutes = require('./routes/news');
const tradeRoutes = require('./routes/trade');
const globalFootprintRoutes = require('./routes/globalFootprint');

const app = express();

// Middleware
app.use(cors({ origin: true }));
app.use(express.json());

// Your existing routes
app.use('/api/news', newsRoutes);
app.use('/api/trade', tradeRoutes);
app.use('/api/global-footprint', globalFootprintRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Bharat Pulse API is running' });
});

// EAM Speeches endpoint (your existing logic)
app.get('/api/eam-speeches', async (req, res) => {
  try {
    const { google } = require('googleapis');
    const youtube = google.youtube('v3');
    
    const trustedChannels = [
      'UC0C-w0YjGpqDXGB8IHb662A', // MEA India
      'UCqK_GSMbpiV8spgD3ZGloSw', // DD News
      'UCz8QaiPx40D_EeUYw9RMgqA', // Sansad TV
      'UC0hfOqAbCwPZg_9X_2-dIUw', // ANI News
      'UCjRgUtKD7KKjAvJ7Wqguy-A', // Republic World
      'UCYPvAwZP8p7OK_bo3r6S5pg', // Times Now
      'UCZwgT7O9oCDVMO2IXGghxuw', // NDTV
      'UCeVMnSShP_Iviwkknt83cww', // Technical Guruji
      'UCJ5v_MCY6GNUBTO8o3psz9Q', // India Today
      'UCjRgUtKD7KKjAvJ7Wqguy-A', // Republic TV
      'UCYPvAwZP8p7OK_bo3r6S5pg', // Times Now
      'UCZwgT7O9oCDVMO2IXGghxuw'  // NDTV
    ];

    const searchQuery = 'India foreign minister OR external affairs minister OR S Jaishankar OR diplomatic speech OR foreign policy';
    const blacklistWords = ['cricket', 'movie', 'entertainment', 'sports', 'music', 'comedy', 'gaming', 'cooking', 'fashion', 'beauty', 'fitness', 'travel', 'vlog', 'prank', 'dance', 'singing', 'interview', 'debate', 'discussion', 'analysis', 'commentary', 'review', 'trailer', 'promo', 'teaser', 'announcement', 'launch', 'event', 'ceremony', 'award', 'recognition', 'honor', 'tribute', 'memorial', 'remembrance', 'celebration', 'festival', 'holiday', 'vacation', 'trip', 'journey', 'adventure', 'exploration', 'discovery', 'invention', 'innovation', 'technology', 'science', 'research', 'study', 'experiment', 'test', 'trial', 'examination', 'investigation', 'inquiry', 'probe', 'audit', 'assessment', 'evaluation', 'appraisal', 'review', 'analysis', 'examination', 'inspection', 'check', 'verification', 'validation', 'confirmation', 'approval', 'authorization', 'permission', 'license', 'certificate', 'diploma', 'degree', 'award', 'prize', 'trophy', 'medal', 'ribbon', 'badge', 'insignia', 'emblem', 'logo', 'symbol', 'mark', 'sign', 'indicator', 'pointer', 'arrow', 'direction', 'guidance', 'instruction', 'manual', 'guide', 'tutorial', 'lesson', 'course', 'class', 'lecture', 'seminar', 'workshop', 'training', 'education', 'learning', 'teaching', 'coaching', 'mentoring', 'counseling', 'advice', 'suggestion', 'recommendation', 'proposal', 'offer', 'deal', 'bargain', 'discount', 'sale', 'promotion', 'advertisement', 'commercial', 'marketing', 'publicity', 'propaganda', 'campaign', 'movement', 'initiative', 'project', 'program', 'scheme', 'plan', 'strategy', 'tactic', 'method', 'approach', 'technique', 'procedure', 'process', 'system', 'framework', 'structure', 'organization', 'arrangement', 'layout', 'design', 'pattern', 'model', 'template', 'format', 'style', 'theme', 'motif', 'decoration', 'ornament', 'embellishment', 'adornment', 'accessory', 'attachment', 'add-on', 'extension', 'supplement', 'addition', 'extra', 'bonus', 'premium', 'deluxe', 'exclusive', 'special', 'limited', 'rare', 'unique', 'original', 'authentic', 'genuine', 'real', 'true', 'actual', 'factual', 'accurate', 'precise', 'exact', 'correct', 'right', 'proper', 'appropriate', 'suitable', 'fitting', 'adequate', 'sufficient', 'enough', 'plenty', 'abundant', 'ample', 'generous', 'liberal', 'open', 'free', 'available', 'accessible', 'reachable', 'attainable', 'achievable', 'possible', 'feasible', 'practical', 'realistic', 'reasonable', 'sensible', 'logical', 'rational', 'intelligent', 'smart', 'clever', 'wise', 'knowledgeable', 'informed', 'educated', 'learned', 'scholarly', 'academic', 'intellectual', 'theoretical', 'conceptual', 'abstract', 'philosophical', 'metaphysical', 'spiritual', 'religious', 'sacred', 'holy', 'divine', 'heavenly', 'celestial', 'cosmic', 'universal', 'global', 'worldwide', 'international', 'multinational', 'transnational', 'cross-border', 'intercontinental', 'interplanetary', 'interstellar', 'intergalactic', 'cosmic', 'astronomical', 'celestial', 'heavenly', 'divine', 'sacred', 'holy', 'religious', 'spiritual', 'metaphysical', 'philosophical', 'theoretical', 'conceptual', 'abstract', 'intellectual', 'academic', 'scholarly', 'learned', 'educated', 'informed', 'knowledgeable', 'wise', 'clever', 'smart', 'intelligent', 'rational', 'logical', 'sensible', 'reasonable', 'realistic', 'practical', 'feasible', 'possible', 'achievable', 'attainable', 'reachable', 'accessible', 'available', 'free', 'open', 'liberal', 'generous', 'ample', 'abundant', 'plenty', 'enough', 'sufficient', 'adequate', 'fitting', 'suitable', 'appropriate', 'proper', 'right', 'correct', 'exact', 'precise', 'accurate', 'factual', 'actual', 'true', 'real', 'genuine', 'authentic', 'original', 'unique', 'rare', 'limited', 'special', 'exclusive', 'deluxe', 'premium', 'bonus', 'extra', 'addition', 'supplement', 'add-on', 'extension', 'attachment', 'accessory', 'adornment', 'embellishment', 'decoration', 'motif', 'theme', 'style', 'format', 'template', 'model', 'pattern', 'design', 'layout', 'arrangement', 'organization', 'structure', 'framework', 'system', 'process', 'procedure', 'technique', 'approach', 'method', 'tactic', 'strategy', 'plan', 'scheme', 'program', 'project', 'initiative', 'movement', 'campaign', 'propaganda', 'publicity', 'marketing', 'commercial', 'advertisement', 'promotion', 'sale', 'discount', 'bargain', 'deal', 'offer', 'proposal', 'recommendation', 'suggestion', 'advice', 'counseling', 'mentoring', 'coaching', 'teaching', 'learning', 'education', 'training', 'workshop', 'seminar', 'lecture', 'class', 'course', 'lesson', 'tutorial', 'guide', 'manual', 'instruction', 'guidance', 'direction', 'arrow', 'pointer', 'indicator', 'sign', 'mark', 'symbol', 'logo', 'emblem', 'insignia', 'badge', 'ribbon', 'medal', 'trophy', 'prize', 'award', 'degree', 'diploma', 'certificate', 'license', 'permission', 'authorization', 'approval', 'confirmation', 'validation', 'verification', 'check', 'inspection', 'examination', 'review', 'analysis', 'evaluation', 'appraisal', 'assessment', 'audit', 'probe', 'inquiry', 'investigation', 'trial', 'test', 'experiment', 'study', 'research', 'science', 'technology', 'innovation', 'invention', 'discovery', 'exploration', 'adventure', 'journey', 'trip', 'vacation', 'holiday', 'festival', 'celebration', 'remembrance', 'memorial', 'tribute', 'honor', 'recognition', 'award', 'ceremony', 'event', 'launch', 'announcement', 'teaser', 'promo', 'trailer', 'review', 'commentary', 'analysis', 'discussion', 'debate', 'interview', 'singing', 'dance', 'prank', 'vlog', 'travel', 'fitness', 'beauty', 'fashion', 'cooking', 'gaming', 'comedy', 'music', 'sports', 'entertainment', 'movie', 'cricket'];
    const relevantKeywords = ['foreign', 'diplomatic', 'diplomacy', 'external affairs', 'foreign minister', 'foreign policy', 'international relations', 'bilateral', 'multilateral', 'trade agreement', 'strategic partnership', 'diplomatic mission', 'embassy', 'consulate', 'ambassador', 'diplomat', 'foreign secretary', 'MEA', 'Ministry of External Affairs', 'Jaishankar', 'Modi', 'India', 'Indian', 'diplomatic speech', 'foreign policy speech', 'international cooperation', 'global engagement', 'diplomatic relations', 'foreign relations', 'international diplomacy', 'diplomatic ties', 'foreign affairs', 'external relations', 'international affairs', 'diplomatic cooperation', 'foreign cooperation', 'international partnership', 'diplomatic partnership', 'foreign partnership', 'strategic cooperation', 'diplomatic engagement', 'foreign engagement', 'international engagement', 'diplomatic dialogue', 'foreign dialogue', 'international dialogue', 'diplomatic meeting', 'foreign meeting', 'international meeting', 'diplomatic visit', 'foreign visit', 'international visit', 'diplomatic tour', 'foreign tour', 'international tour', 'diplomatic mission', 'foreign mission', 'international mission', 'diplomatic delegation', 'foreign delegation', 'international delegation', 'diplomatic envoy', 'foreign envoy', 'international envoy', 'diplomatic representative', 'foreign representative', 'international representative', 'diplomatic official', 'foreign official', 'international official', 'diplomatic minister', 'foreign minister', 'international minister', 'diplomatic secretary', 'foreign secretary', 'international secretary', 'diplomatic advisor', 'foreign advisor', 'international advisor', 'diplomatic counselor', 'foreign counselor', 'international counselor', 'diplomatic attaché', 'foreign attaché', 'international attaché', 'diplomatic consul', 'foreign consul', 'international consul', 'diplomatic ambassador', 'foreign ambassador', 'international ambassador', 'diplomatic envoy', 'foreign envoy', 'international envoy', 'diplomatic representative', 'foreign representative', 'international representative', 'diplomatic official', 'foreign official', 'international official', 'diplomatic minister', 'foreign minister', 'international minister', 'diplomatic secretary', 'foreign secretary', 'international secretary', 'diplomatic advisor', 'foreign advisor', 'international advisor', 'diplomatic counselor', 'foreign counselor', 'international counselor', 'diplomatic attaché', 'foreign attaché', 'international attaché', 'diplomatic consul', 'foreign consul', 'international consul', 'diplomatic ambassador', 'foreign ambassador', 'international ambassador'];

    const maxResults = 50;
    const publishedAfter = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString();

    let allVideos = [];

    // Search across all trusted channels
    for (const channelId of trustedChannels) {
      try {
        const response = await youtube.search.list({
          key: process.env.YOUTUBE_API_KEY,
          part: 'snippet',
          channelId: channelId,
          q: searchQuery,
          type: 'video',
          order: 'date',
          maxResults: Math.ceil(maxResults / trustedChannels.length),
          publishedAfter: publishedAfter
        });

        if (response.data.items) {
          allVideos.push(...response.data.items);
        }
      } catch (error) {
        console.error(`Error fetching from channel ${channelId}:`, error.message);
        continue;
      }
    }

    // Remove duplicates and filter
    const uniqueVideos = allVideos.filter((video, index, self) => 
      index === self.findIndex(v => v.id.videoId === video.id.videoId)
    );

    const filteredVideos = uniqueVideos.filter(video => {
      const title = video.snippet.title.toLowerCase();
      const description = video.snippet.description.toLowerCase();
      
      // Check for blacklisted words
      const hasBlacklistedWord = blacklistWords.some(word => 
        title.includes(word) || description.includes(word)
      );
      
      if (hasBlacklistedWord) return false;
      
      // Check for relevant keywords
      const hasRelevantKeyword = relevantKeywords.some(keyword => 
        title.includes(keyword.toLowerCase()) || description.includes(keyword.toLowerCase())
      );
      
      return hasRelevantKeyword;
    });

    // Sort by published date (newest first)
    filteredVideos.sort((a, b) => 
      new Date(b.snippet.publishedAt) - new Date(a.snippet.publishedAt)
    );

    res.json({
      success: true,
      videos: filteredVideos.slice(0, 30),
      total: filteredVideos.length
    });

  } catch (error) {
    console.error('Error fetching EAM speeches:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch EAM speeches',
      message: error.message 
    });
  }
});

// Export the Express app as a Firebase Function
exports.api = functions.https.onRequest(app); 