

console.log("🚀 Starting backend server...");
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;
const axios = require('axios');
const tradeRoute = require('./routes/trade');
const YOUTUBE_API_KEY = 'AIzaSyBFomi9rYEoSvaqvrDUkDvHcxSfVB_y_oQ';
const newsRoutes = require('./routes/news');
const globalFootprintRoutes = require('./routes/globalFootprint');


// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', tradeRoute);
app.use('/api/news', newsRoutes);
app.use('/api/global-footprint', globalFootprintRoutes);


// Test route to check server is working
app.get('/', (req, res) => {
  res.send('🌐 BharatPulse backend running...');
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'BharatPulse backend is running'
  });
});

// EAM Speeches API
app.get('/api/eam-speeches', async (req, res) => {
  console.log('🎯 EAM Speeches API called');
  
  const trustedChannels = [
    // Official Government Sources
    'UCl3UjgVOIGRcf3lHvTUNY0g', // MEA India (Ministry of External Affairs)
    'UC1Z4Vgk9wW3ZlUOQ3pJc4Yw', // Sansad TV (Parliament)
    'UCZFMm1mMw0F81Z37aaEzTUA', // DD News (Doordarshan)
    'UCQ8vwl6oW5zvF7cVZrAqZ7A', // Rajya Sabha TV
    
    // Major Indian News Channels
    'UCZ1ZKNOBddtHOcQHn4fG3yQ', // NDTV
    'UC_gUM8rL-Lrg6O3adPW9K1g', // WION (World Is One News)
    'UCIvaSdFKkZLkbe1nJcC2ZoA', // Times Now
    'UCZFMm1mMw0F81Z37aaEzTUA', // Zee News
    'UC83jt4dlz1Gjl58fzQrrKZg', // ABP News
    'UC16niRr50-MSBwiO3YDb3RA', // India Today
    'UCQfwfsi5VrQ8yKZ-UWmAEFg', // Republic TV
    'UCQfwfsi5VrQ8yKZ-UWmAEFg', // Aaj Tak
    
    // International News Channels
    'UC16niRr50-MSBwiO3YDb3RA', // BBC World News
    'UCupvZG-5ko_eiXAupbDfxWw', // CNN International
    'UCNye-wNBqNL5ZzHSJj3l8Bg', // Al Jazeera English
    'UCQfwfsi5VrQ8yKZ-UWmAEFg', // France 24
    'UCknLrEdhRCp1aegoMqRaCZg', // DW News
    
    // Additional Reputable Sources
    'UCQfwfsi5VrQ8yKZ-UWmAEFg', // The Hindu
    'UCQfwfsi5VrQ8yKZ-UWmAEFg', // Indian Express
    'UCQfwfsi5VrQ8yKZ-UWmAEFg', // Hindustan Times
  ];

  const searchQuery = 'India foreign policy OR MEA OR External Affairs OR Jaishankar OR PM Modi speech OR diplomacy OR UN OR G20 OR BRICS';
  const blacklistWords = ['slams', 'criticism', 'mock', 'controversy', 'opposition', 'debate', 'attack', 'politics', 'breaking', 'live', 'latest', 'update'];
  
  // Keywords that indicate relevant diplomatic content
  const relevantKeywords = [
    'foreign policy', 'diplomacy', 'external affairs', 'mea', 'jaishankar', 
    'pm modi', 'un', 'g20', 'brics', 'sco', 'speech', 'address', 'statement',
    'bilateral', 'multilateral', 'international', 'global', 'summit', 'meeting'
  ];

  try {
    console.log('🔍 Starting YouTube API search...');
    console.log('🔑 Using API Key:', YOUTUBE_API_KEY ? 'Present' : 'Missing');
    
         const allVideos = [];

                       // Search trusted channels for relevant diplomatic content
       for (const channelId of trustedChannels.slice(0, 12)) { // Search first 12 channels for better performance
        console.log(`🔍 Searching trusted channel: ${channelId}`);
        
        try {
          const channelRes = await axios.get('https://www.googleapis.com/youtube/v3/search', {
            params: {
              key: YOUTUBE_API_KEY,
              q: 'India foreign policy OR diplomacy OR MEA OR Jaishankar OR PM Modi',
              part: 'snippet',
              type: 'video',
              order: 'date',
                             maxResults: 5,
              channelId: channelId,
              publishedAfter: '2023-01-01T00:00:00Z',
            },
            timeout: 5000
          });

          if (channelRes.data.items && channelRes.data.items.length > 0) {
            const channelVideos = channelRes.data.items
              .filter(item => item.id.kind === 'youtube#video')
                             .filter(item => {
                 const title = item.snippet.title.toLowerCase();
                 const channelTitle = item.snippet.channelTitle.toLowerCase();
                 
                 // More lenient filtering - just remove blacklisted words
                 const isClean = !blacklistWords.some(badWord => title.includes(badWord));
                 
                 return isClean;
               })
              .map(item => ({
                id: item.id.videoId,
                title: item.snippet.title,
                thumbnail: item.snippet.thumbnails.high.url,
                speaker: item.snippet.channelTitle,
                publishedAt: item.snippet.publishedAt,
              }));

                         allVideos.push(...channelVideos);
             console.log(`✅ Found ${channelVideos.length} relevant videos from channel`);
          }
        } catch (channelError) {
          console.log(`⚠️ Error searching channel ${channelId}:`, channelError.message);
        }
      }

           // Do a focused search for high-quality diplomatic content
      console.log('🔍 Doing focused diplomatic search...');
      
      const resYt = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          key: YOUTUBE_API_KEY,
          q: 'India foreign policy speech OR MEA Jaishankar OR PM Modi UN OR G20',
          part: 'snippet',
          type: 'video',
          order: 'date',
          maxResults: 10,
          publishedAfter: '2023-01-01T00:00:00Z',
        },
        timeout: 10000
      });

     console.log('✅ YouTube API response received');

     if (resYt.data.items && resYt.data.items.length > 0) {
       const filteredVideos = resYt.data.items
         .filter(item => item.id.kind === 'youtube#video')
         .filter(item => {
           const title = item.snippet.title.toLowerCase();
           const channelTitle = item.snippet.channelTitle.toLowerCase();
           
                       // More lenient filtering - just remove blacklisted words
            const isClean = !blacklistWords.some(badWord => title.includes(badWord));
            
            return isClean;
         })
         .map(item => ({
           id: item.id.videoId,
           title: item.snippet.title,
           thumbnail: item.snippet.thumbnails.high.url,
           speaker: item.snippet.channelTitle,
           publishedAt: item.snippet.publishedAt,
         }));

       allVideos.push(...filteredVideos);
       console.log(`✅ Found ${filteredVideos.length} high-quality diplomatic videos`);
     } else {
       console.log('⚠️ No high-quality videos found');
     }

         // Remove duplicates and sort by newest
     const uniqueVideos = allVideos.filter((video, index, self) => 
       index === self.findIndex(v => v.id === video.id)
     );
     
     uniqueVideos.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

     console.log(`🎯 Returning ${uniqueVideos.length} unique videos`);

         res.json({
       videos: uniqueVideos,
       nextPageToken: null,
     });

     } catch (error) {
     console.error('❌ Error fetching filtered EAM speeches:', error.message);
     console.error('❌ Error details:', error.response?.data || error);
     
     // Return empty array with error details
     res.status(500).json({
       videos: [],
       nextPageToken: null,
       error: error.message,
       message: 'Failed to fetch videos from YouTube API'
     });
   }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server live on http://localhost:${PORT}`);
});



