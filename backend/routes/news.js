const express = require('express');
const axios = require('axios');
const router = express.Router();

// Indian news sources focused on diplomacy and foreign policy
const INDIAN_NEWS_SOURCES = [
  // Direct MEA content
  {
    name: 'MEA India',
    url: 'https://mea.gov.in/rss.xml',
    category: 'DIPLOMATIC'
  },
  // Diplomacy-focused journalism
  {
    name: 'Hindustan Times - Diplomacy',
    url: 'https://www.hindustantimes.com/feeds/rss/diplomacy/rssfeed.xml',
    category: 'DIPLOMATIC'
  },
  // Google News with foreign policy keywords
  {
    name: 'Google News - Foreign Policy',
    url: 'https://news.google.com/rss/search?q=India+foreign+policy+OR+India+diplomacy+OR+Jaishankar+OR+bilateral+talks+OR+strategic+ties&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'DIPLOMATIC'
  },
  // International news with diplomacy focus
  {
    name: 'The Hindu - International',
    url: 'https://www.thehindu.com/news/international/feeder/default.rss',
    category: 'INTERNATIONAL'
  },
  {
    name: 'Indian Express - World',
    url: 'https://indianexpress.com/section/world/feed/',
    category: 'INTERNATIONAL'
  },
  // Additional diplomacy-focused sources
  {
    name: 'Google News - Bilateral Relations',
    url: 'https://news.google.com/rss/search?q=India+China+OR+India+USA+OR+India+Russia+OR+India+Japan+OR+India+Australia+OR+India+UK+OR+India+France+OR+India+Germany+OR+India+Canada&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'BILATERAL'
  },
  {
    name: 'Google News - Multilateral Forums',
    url: 'https://news.google.com/rss/search?q=India+G20+OR+India+BRICS+OR+India+UN+OR+India+ASEAN+OR+India+SAARC+OR+India+QUAD+OR+India+UNGA&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'MULTILATERAL'
  },
  // More focused diplomatic sources
  {
    name: 'Google News - India Global',
    url: 'https://news.google.com/rss/search?q=India+global+OR+India+international+OR+India+world+affairs&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'GLOBAL'
  },
  {
    name: 'Google News - Strategic Affairs',
    url: 'https://news.google.com/rss/search?q=India+strategic+OR+India+defense+OR+India+security+OR+India+military&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'STRATEGIC'
  },
  {
    name: 'Google News - Economic Diplomacy',
    url: 'https://news.google.com/rss/search?q=India+trade+OR+India+economic+diplomacy+OR+India+FTA+OR+India+investment&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'ECONOMIC'
  },
  // Additional focused sources
  {
    name: 'Google News - MEA',
    url: 'https://news.google.com/rss/search?q=MEA+OR+Ministry+of+External+Affairs+OR+Jaishankar+speech+OR+diplomatic+visit&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'DIPLOMATIC'
  },
  {
    name: 'Google News - International Relations',
    url: 'https://news.google.com/rss/search?q=India+international+relations+OR+India+foreign+minister+OR+India+ambassador+OR+India+embassy&hl=en-IN&gl=IN&ceid=IN:en',
    category: 'DIPLOMATIC'
  }
];

// Simple cache for news articles
let newsCache = {
  articles: [],
  timestamp: 0,
  cacheDuration: 5 * 60 * 1000 // 5 minutes cache
};

// Function to get Indian diplomatic news
const fetchIndianDiplomaticNews = async () => {
  // Check cache first
  const now = Date.now();
  if (newsCache.articles.length > 0 && (now - newsCache.timestamp) < newsCache.cacheDuration) {
    console.log('Returning cached news articles');
    return newsCache.articles;
  }
  
  const allArticles = [];
  
  // Fetch all RSS feeds in parallel for faster loading
  const fetchPromises = INDIAN_NEWS_SOURCES.map(async (source) => {
    try {
      const response = await axios.get(source.url, {
        timeout: 8000, // Reduced timeout from 15000 to 8000ms
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      const { XMLParser } = require('fast-xml-parser');
      const parser = new XMLParser();
      const data = parser.parse(response.data);
      
      if (data.rss && data.rss.channel && data.rss.channel.item) {
        const rawItems = data.rss.channel.item || [];
        const seenTitles = new Set();
        const articles = rawItems.slice(0, 50).map(item => { // Increased to 50 for unlimited news access
          const title = item.title?.trim();
          if (!title || seenTitles.has(title)) return null;
          seenTitles.add(title);
          return {
            title,
            link: item.link,
            description: (item['content:encoded'] || item.description || '').replace(/<[^>]*>/g, ''),
            pubDate: item.pubDate,
            source: source.name,
            category: source.category
          };
        }).filter(Boolean);
        
        return articles;
      }
      return [];
    } catch (error) {
      console.error(`Error fetching from ${source.name}:`, error.message);
      return [];
    }
  });

  try {
    const results = await Promise.allSettled(fetchPromises);
    
    results.forEach((result, index) => {
      if (result.status === 'fulfilled' && result.value) {
        allArticles.push(...result.value);
      }
    });
    
    // Update cache
    newsCache.articles = allArticles;
    newsCache.timestamp = now;
    
    console.log(`Fetched ${allArticles.length} total articles from RSS sources`);
    return allArticles;
  } catch (error) {
    console.error('Error in parallel fetching:', error.message);
    return [];
  }
};

// Function to filter for Indian diplomatic and foreign policy news
const filterIndianDiplomaticNews = (articles) => {
  // Positive keywords - articles MUST contain these to be included
  const includeKeywords = [
    'foreign policy', 'diplomacy', 'bilateral', 'strategic', 'talks',
    'jaishankar', 'g20', 'quad', 'brics', 'unga', 'global south', 'agreements',
    'engagements', 'india-us', 'india-china', 'mea', 'mou', 'global recognition',
    'diplomatic', 'ambassador', 'embassy', 'consulate', 'foreign minister',
    'external affairs', 'international relations', 'summit', 'meeting',
    'negotiations', 'partnership', 'cooperation', 'alliance', 'treaty',
    'india-russia', 'india-japan', 'india-australia', 'india-uk', 'india-france',
    'india-germany', 'india-canada', 'united nations', 'asean', 'saarc',
    'nam', 'commonwealth', 'world bank', 'imf', 'wto', 'who', 'unesco',
    'security council', 'prime minister', 'president', 'vice president',
    'minister of external affairs', 'foreign secretary', 'joint secretary',
    'additional secretary', 'minister of state', 'high commissioner',
    'vibrant gujarat', 'pravasi bharatiya', 'indian ocean', 'indo-pacific',
    'act east', 'south china sea', 'neighbourhood first', 'sagar',
    'vasudhaiva kutumbakam', 'non-alignment', 'fdi', 'foreign direct investment',
    'fta', 'free trade agreement', 'cepa', 'rcep', 'connectivity',
    'infrastructure', 'port', 'railway', 'highway', 'corridor',
    'blue economy', 'green economy', 'sustainable development', 'sdgs'
  ];
  
  // Keywords that indicate non-diplomatic content (to exclude)
  const excludeKeywords = [
    'cricket', 'ipl', 'bcci', 'sports', 'entertainment', 'bollywood', 'movie',
    'celebrity', 'gossip', 'fashion', 'recipe', 'quiz', 'upi', 'informal sector',
    'north pole', 'south pole', 'pant', 'woakes', 'tendulkar', 'anderson',
    'impotent', 'court', 'bombay hc', 'defamation', 'husband', 'wife',
    'divorce', 'marriage', 'family court', 'domestic', 'personal',
    'weather', 'rain', 'temperature', 'climate', 'local news',
    'traffic', 'accident', 'crime', 'police', 'arrest', 'murder',
    'robbery', 'theft', 'local politics', 'municipal', 'corporation',
    'school', 'college', 'education', 'exam', 'result', 'admission',
    'health', 'medical', 'hospital', 'doctor', 'patient', 'disease',
    'coronavirus', 'covid', 'vaccine', 'medicine', 'pharmacy',
    'business', 'stock', 'market', 'share', 'company', 'profit',
    'loss', 'revenue', 'earnings', 'quarterly', 'financial',
    'technology', 'app', 'software', 'startup', 'funding', 'investment',
    'real estate', 'property', 'house', 'apartment', 'rent', 'sale',
    'automobile', 'car', 'bike', 'vehicle', 'transport', 'travel',
    'tourism', 'hotel', 'restaurant', 'food', 'cuisine', 'recipe'
  ];
  
  // Function to check if article contains diplomatic keywords
  const isDiplomaticNews = (title, content) => {
    const text = `${title} ${content}`.toLowerCase();
    return includeKeywords.some(keyword =>
      text.includes(keyword.toLowerCase())
    );
  };
  
  const filteredArticles = articles.filter(article => {
    const text = `${article.title} ${article.description}`.toLowerCase();
    
    const hasDiplomaticKeywords = isDiplomaticNews(article.title, article.description);
    const hasExclusionKeywords = excludeKeywords.some(keyword => text.includes(keyword));
    
    // Include only if it has diplomatic keywords and doesn't have exclusion keywords
    // Removed freshness check for unlimited news access
    return hasDiplomaticKeywords && !hasExclusionKeywords;
  });
  
  // Debug logging
  const excludedByKeywords = articles.filter(a => {
    const text = `${a.title} ${a.description}`.toLowerCase();
    return excludeKeywords.some(keyword => text.includes(keyword));
  });
  if (excludedByKeywords.length > 0) {
    console.log("Excluded by keywords:", excludedByKeywords.slice(0, 3).map(a => a.title));
  }
  
  const excludedByNoDiplomaticKeywords = articles.filter(a => !isDiplomaticNews(a.title, a.description));
  if (excludedByNoDiplomaticKeywords.length > 0) {
    console.log("Excluded by no diplomatic keywords:", excludedByNoDiplomaticKeywords.slice(0, 3).map(a => a.title));
  }
  
  console.log(`Filtered ${articles.length} articles down to ${filteredArticles.length} diplomatic news articles`);
  
  return filteredArticles;
};

router.get('/', async (req, res) => {
  try {
    const startTime = Date.now();
    console.log('Fetching Indian diplomatic news...');
    
    // Get pagination parameters
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50; // Increased default limit for more articles per page
    const offset = (page - 1) * limit;
    
    // Get news from RSS sources only
    let articles = await fetchIndianDiplomaticNews();
    
    console.log(`Fetched ${articles.length} articles from RSS sources in ${Date.now() - startTime}ms`);
    
    // Filter for diplomatic/foreign policy news
    const filterStartTime = Date.now();
    articles = filterIndianDiplomaticNews(articles);
    console.log(`Filtered articles in ${Date.now() - filterStartTime}ms`);
    
    // Sort by date
    const sortedArticles = articles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
    
    // Apply pagination
    const paginatedArticles = sortedArticles.slice(offset, offset + limit);
    const totalArticles = sortedArticles.length;
    const totalPages = Math.ceil(totalArticles / limit);
    const hasMore = page < totalPages;
    
    const totalTime = Date.now() - startTime;
    console.log(`Returning ${paginatedArticles.length} Indian diplomatic news articles (page ${page}/${totalPages}) in ${totalTime}ms total`);
    
    res.json({
      articles: paginatedArticles,
      pagination: {
        currentPage: page,
        totalPages: totalPages,
        totalArticles: totalArticles,
        hasMore: hasMore,
        limit: limit
      }
    });
    
  } catch (error) {
    console.error('Error fetching Indian diplomatic news:', error.message);
    res.status(500).json({ error: 'Failed to fetch Indian diplomatic news' });
  }
});

module.exports = router;
