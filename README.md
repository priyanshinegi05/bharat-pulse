# 🇮🇳 Bharat Pulse – India’s Global Engagement Platform

[![GitHub stars](https://img.shields.io/github/stars/priyanshinegi05/bharat-pulse?style=social)](https://github.com/priyanshinegi05/bharat-pulse/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/priyanshinegi05/bharat-pulse?style=social)](https://github.com/priyanshinegi05/bharat-pulse/network)
[![GitHub issues](https://img.shields.io/github/issues/priyanshinegi05/bharat-pulse)](https://github.com/priyanshinegi05/bharat-pulse/issues)
[![GitHub license](https://img.shields.io/github/license/priyanshinegi05/bharat-pulse)](https://github.com/priyanshinegi05/bharat-pulse/blob/main/LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/priyanshinegi05/bharat-pulse)](https://github.com/priyanshinegi05/bharat-pulse/commits/main)

**“Vasudhaiva Kutumbakam – The World is One Family.”**

Bharat Pulse is a full-stack diplomatic intelligence platform that visualizes and analyzes India's international engagements. From real-time diplomatic news to trade dashboards and foreign policy timelines, Bharat Pulse offers a one-stop view of India's global footprint.

---

## 🚀 Features

- 🌐 **Interactive Diplomatic Map** – See India’s embassies, missions, and diplomatic presence worldwide (Leaflet.js)
- 📊 **Trade Analytics Dashboard** – Country-wise comparisons of imports/exports (Recharts)
- 📰 **Live Diplomatic News** – Aggregated from 150+ global and Indian sources via RSS
- 🎥 **EAM Speeches Integration** – Pulled from official YouTube channel using YouTube Data API
- 📅 **Foreign Policy Timeline** – Milestones and doctrines across India's diplomatic history
- 🔍 **Smart Filters & Search** – Find news and data by region, country, or issue
- 🤖 **(Coming Soon)** AI Summarizer – News & speeches summarized using OpenAI API

---

## 🛠 Tech Stack

**Frontend**  
`React.js`, `TypeScript`, `Leaflet.js`, `Recharts`, `CSS3`

**Backend**  
`Node.js`, `Express.js`, `YouTube Data API`, `rss-parser`

**Data Sources**  
- Indian foreign policy news (RSS feeds from 150+ sources)  
- Trade statistics (static & dynamic JSON)  
- YouTube metadata (official MEA channels)

---

## 📸 Screenshots

### Desktop View
![Desktop Dashboard](public/Bharat-pulse-Desktop.png)
*Main page diplomatic insights and news*

### Desktop View (Alternative)
![Desktop Interface](public/Bharat-pulse-Desktop2.png)
*Interactive world map and trade analytics*

### Mobile View
![Mobile Interface](public/Bharat-pulse-Mobile.png)
*Mobile-optimized responsive design*

---

## 📦 Setup Instructions

```bash
# 1. Clone the repo
git clone https://github.com/priyanshinegi05/bharat-pulse
cd bharat-pulse

# 2. Install frontend dependencies
npm install

# 3. Start frontend
npm start
# 4. In a new terminal: Setup backend
cd backend
npm install

# 5. Add your YouTube API key to backend/server.js
# Example:
# const YOUTUBE_API_KEY = 'YOUR_API_KEY_HERE';

# 6. Start backend
npm run dev

💡 Roadmap (Upcoming)
 AI-powered summarization of speeches and news

 Advanced visualization filters by ministry/country

 Admin panel to manage sources and track trends

 Firebase / MongoDB integration for full-stack deployment

🤝 Contributing
Pull requests are welcome!
If you’d like to improve something, fork the repo, create a feature branch, and open a PR.

📬 Contact
👩‍💻 Priyanshi Negi
GitHub: @priyanshinegi05
Email: priyanshinegi001@gmail.com


