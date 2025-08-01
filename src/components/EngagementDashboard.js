import React, { useEffect, useState, useMemo, useCallback } from 'react';
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell
} from 'recharts';
import InteractiveWorldMap from './InteractiveWorldMap';
import './EngagementDashboard.css';

// Cache for trade data
const tradeDataCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const EngagementDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState('CN');
  const [chartsLoaded, setChartsLoaded] = useState(false);
  const [globalFootprintData, setGlobalFootprintData] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedYear, setSelectedYear] = useState('2023');

  // Enhanced color palette for better visual appeal
  const COLORS = [
    '#ff6b35', // Primary orange
    '#3b82f6', // Blue
    '#10b981', // Green
    '#f59e0b', // Amber
    '#8b5cf6', // Purple
    '#ef4444', // Red
    '#06b6d4', // Cyan
    '#84cc16', // Lime
    '#f97316', // Orange
    '#ec4899'  // Pink
  ];

  const COUNTRY_NAMES = {
    CN: 'China',
    US: 'USA',
    RU: 'Russia',
    AE: 'UAE',
    BR: 'Brazil',
    ID: 'Indonesia',
    JP: 'Japan',
    DE: 'Germany',
    FR: 'France'
  };

  // Memoized data transformation
  const transformTrendData = useCallback((indiaExp, indiaImp, compareExp, compareImp) =>
    Object.keys(indiaExp).map(year => ({
      year,
      indiaExports: indiaExp[year] / 1e9,
      indiaImports: indiaImp[year] / 1e9,
      compareExports: compareExp?.[year] / 1e9 || 0,
      compareImports: compareImp?.[year] / 1e9 || 0,
      indiaSurplus: (indiaExp[year] - indiaImp[year]) / 1e9,
    })), []);

  // Fetch trade data with caching
  const fetchTradeData = useCallback(async (countryCode) => {
    const cacheKey = `trade_${countryCode}`;
    const cached = tradeDataCache.get(cacheKey);
    
    if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
      console.log('Using cached trade data for', countryCode);
      return cached.data;
    }

    try {
      console.log('Fetching fresh trade data for', countryCode);
      const response = await axios.get(`http://localhost:5000/api/india-trade?compareWith=${countryCode}`, {
        timeout: 10000 // 10 second timeout
      });
      
      const data = response.data;
      tradeDataCache.set(cacheKey, {
        data,
        timestamp: Date.now()
      });
      
      return data;
    } catch (error) {
      console.error('Failed to load trade stats:', error);
      throw error;
    }
  }, []);

  // Fetch global footprint data
  const fetchGlobalFootprintData = useCallback(async () => {
    try {
      console.log('🌍 Fetching global footprint data...');
      const response = await axios.get('http://localhost:5000/api/global-footprint', {
        timeout: 15000 // 15 second timeout
      });
      
      console.log('✅ Global footprint data loaded:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Failed to load global footprint data:', error);
      return null;
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // Load both trade data and global footprint data in parallel
        const [tradeData, footprintData] = await Promise.allSettled([
          fetchTradeData(selectedCountry),
          fetchGlobalFootprintData()
        ]);
        
        setData(tradeData.status === 'fulfilled' ? tradeData.value : null);
        setGlobalFootprintData(footprintData.status === 'fulfilled' ? footprintData.value : null);
        
        // Lazy load charts after data is loaded
        setTimeout(() => {
          setChartsLoaded(true);
        }, 100);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedCountry, fetchTradeData, fetchGlobalFootprintData]);

  // Memoized chart data
  const chartData = useMemo(() => {
    if (!data) return null;
    return transformTrendData(
      data.exportTrends,
      data.importTrends,
      data.compareExportTrends,
      data.compareImportTrends
    );
  }, [data, transformTrendData]);

  // Custom tooltip component for better styling
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'rgba(15, 20, 25, 0.95)',
          border: '1px solid rgba(255, 107, 53, 0.3)',
          borderRadius: '12px',
          padding: '12px 16px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(20px)',
          color: '#ffffff',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          <p style={{ margin: '0 0 8px 0', color: '#ff6b35', fontWeight: '600' }}>
            {label}
          </p>
          {payload.map((entry, index) => (
            <p key={index} style={{ 
              margin: '4px 0', 
              color: entry.color,
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px'
            }}>
              <span>{entry.name}:</span>
              <span style={{ fontWeight: '600' }}>${entry.value.toFixed(2)}B</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="gov-dashboard">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading trade statistics...</p>
        </div>
      </div>
    );
  }

  if (!data) return (
    <div className="gov-dashboard">
      <div className="loading-container">
        <p>Failed to load trade data</p>
      </div>
    </div>
  );

  return (
    <div className="gov-dashboard">
      {/* Government Header */}
      <div className="gov-header">
        <div className="gov-header-top">
          <div className="gov-logo-section">
            <div className="ashoka-chakra">☸</div>
            <div className="gov-department">
              <div className="dept-name">Bharat Pulse</div>
              <div className="dept-subtitle">India's Global Engagement Platform</div>
              <div className="motto">सत्यमेव जयते</div>
            </div>
          </div>
          <div className="gov-center-logo">
            <div className="ashoka-chakra">☸</div>
            <div className="center-dept">Trade & Diplomacy Analytics</div>
          </div>
          <div className="gov-right-logo">
            <div className="bharat-pulse-logo">BHARAT PULSE</div>
            <div className="logo-subtitle">DIPLOMACY | TRADE | ENGAGEMENT | PARTNERSHIPS</div>
          </div>
        </div>
        

      </div>

      {/* Main Dashboard Content */}
      <div className="gov-main-content">


        {/* Main Dashboard Area */}
        <div className="gov-dashboard-content" style={{ marginLeft: 0, width: '100%' }}>
          <h1 className="dashboard-title">India's Global Trade Snapshot — {data.year}</h1>

          {/* Top Stats Cards */}
          <div className="metrics-grid">
            <div className="metric-card primary">
              <div className="metric-header">Exports</div>
              <div className="metric-value">${(data.exports ?? 0).toLocaleString()}</div>
              <div className="metric-progress">
                <div className="progress-bar" style={{width: '85%'}}></div>
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">Imports</div>
              <div className="metric-value">${(data.imports ?? 0).toLocaleString()}</div>
              <div className="metric-subtitle">Total Value</div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">Trade Balance</div>
              <div className="metric-value">
                {data.exports - data.imports >= 0
                  ? `Surplus $${(data.exports - data.imports).toLocaleString()}`
                  : `Deficit $${Math.abs(data.exports - data.imports).toLocaleString()}`}
              </div>
              <div className="metric-subtitle">
                {data.exports - data.imports >= 0 ? 'Positive Balance' : 'Negative Balance'}
              </div>
            </div>
          </div>

          {/* Top Export & Import Partners */}
          <div className="partners-section">
            <div className="partners-grid">
              <div className="partners-card">
                <h3>Top 5 Export Partners</h3>
                {data.topExportPartners?.map((partner, i) => (
                  <div key={i} className="partner-item">
                    <span className="partner-name">{partner.country}</span>
                    <span className="partner-value">${partner.value}B</span>
                  </div>
                ))}
              </div>

              <div className="partners-card">
                <h3>Top 5 Import Partners</h3>
                {data.topImportPartners?.map((partner, i) => (
                  <div key={i} className="partner-item">
                    <span className="partner-name">{partner.country}</span>
                    <span className="partner-value">${partner.value}B</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pie Charts - Lazy Loaded */}
          {chartsLoaded && (
            <div className="charts-section">
              <div className="chart-container pie-chart-container">
                <h3 className="chart-title">Export Share</h3>
                <PieChart width={350} height={350} className="mobile-pie-chart">
                  <Pie
                    data={data.topExportPartners}
                    dataKey="value"
                    nameKey="country"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    innerRadius={60}
                    fill="#8884d8"
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    isAnimationActive={false}
                    paddingAngle={2}
                  >
                    {data.topExportPartners.map((entry, index) => (
                      <Cell key={`cell-exp-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={<CustomTooltip />}
                    formatter={(value) => `$${value}B`}
                  />
                </PieChart>
              </div>

              <div className="chart-container pie-chart-container">
                <h3 className="chart-title">Import Share</h3>
                <PieChart width={350} height={350} className="mobile-pie-chart">
                  <Pie
                    data={data.topImportPartners}
                    dataKey="value"
                    nameKey="country"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    innerRadius={60}
                    fill="#82ca9d"
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    isAnimationActive={false}
                    paddingAngle={2}
                  >
                    {data.topImportPartners.map((entry, index) => (
                      <Cell key={`cell-imp-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={<CustomTooltip />}
                    formatter={(value) => `$${value}B`}
                  />
                </PieChart>
              </div>
            </div>
          )}

          {/* Country Selector */}
          <div className="select-wrapper">
            <label htmlFor="country-select">Compare with:</label>
            <select
              id="country-select"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              aria-label="Select country to compare with India"
            >
              {Object.entries(COUNTRY_NAMES).map(([code, name]) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>
          </div>

          {/* Line Chart - Lazy Loaded */}
          {chartsLoaded && chartData && (
            <div className="line-chart-section">
              <h3 className="chart-title">Trade Trends: India vs {COUNTRY_NAMES[selectedCountry]} (2019–2023)</h3>
              {window.innerWidth <= 768 && (
                <p style={{ fontSize: '0.8rem', color: '#6b7280', textAlign: 'center', marginBottom: '1rem' }}>
                  Tap on legend items to show/hide data series
                </p>
              )}

              <ResponsiveContainer width="100%" height={400} className="line-chart-responsive">
                <LineChart
                  data={chartData}
                  margin={{ 
                    top: window.innerWidth <= 768 ? 60 : 40, 
                    right: window.innerWidth <= 768 ? 30 : 60, 
                    left: window.innerWidth <= 768 ? 20 : 40, 
                    bottom: window.innerWidth <= 768 ? 60 : 40 
                  }}
                >
                  <CartesianGrid strokeDasharray="4 4" stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis
                    dataKey="year"
                    stroke="#8fa1c1"
                    tick={{ fontSize: 14, fill: '#8fa1c1' }}
                    axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                    tickLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                  />
                  <YAxis
                    stroke="#8fa1c1"
                    tickFormatter={(value) => `$${value}B`}
                    width={window.innerWidth <= 768 ? 60 : 90}
                    tick={{ fontSize: window.innerWidth <= 768 ? 11 : 14, fill: '#8fa1c1' }}
                    axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                    tickLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    verticalAlign="top"
                    wrapperStyle={{ 
                      color: '#8fa1c1', 
                      fontWeight: '600', 
                      fontSize: window.innerWidth <= 768 ? 11 : 14,
                      paddingBottom: window.innerWidth <= 768 ? '35px' : '25px'
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="indiaExports"
                    stroke="#ff6b35"
                    name="India Exports"
                    strokeWidth={2}
                    dot={{ r: 4, fill: '#ff6b35', strokeWidth: 1, stroke: '#ffffff' }}
                    activeDot={{ r: 6, fill: '#ff6b35', strokeWidth: 2, stroke: '#ffffff' }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="indiaImports"
                    stroke="#ef4444"
                    name="India Imports"
                    strokeWidth={2}
                    dot={{ r: 4, fill: '#ef4444', strokeWidth: 1, stroke: '#ffffff' }}
                    activeDot={{ r: 6, fill: '#ef4444', strokeWidth: 2, stroke: '#ffffff' }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="compareExports"
                    stroke="#3b82f6"
                    name={`${COUNTRY_NAMES[selectedCountry]} Exports`}
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#3b82f6', strokeWidth: 1, stroke: '#ffffff' }}
                    activeDot={{ r: 5, fill: '#3b82f6', strokeWidth: 2, stroke: '#ffffff' }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="compareImports"
                    stroke="#f59e0b"
                    name={`${COUNTRY_NAMES[selectedCountry]} Imports`}
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#f59e0b', strokeWidth: 1, stroke: '#ffffff' }}
                    activeDot={{ r: 5, fill: '#f59e0b', strokeWidth: 2, stroke: '#ffffff' }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="indiaSurplus"
                    stroke="#8b5cf6"
                    name="India Trade Surplus"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#8b5cf6', strokeWidth: 1, stroke: '#ffffff' }}
                    activeDot={{ r: 5, fill: '#8b5cf6', strokeWidth: 2, stroke: '#ffffff' }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Global Footprint Section */}
          {globalFootprintData && (
            <div className="footprint-section">
              <h2>🌍 India's Global Footprint</h2>
              
              {/* Economic Engagement Card */}
              {globalFootprintData.economic && (
                <div className="footprint-card">
                  <h3>💰 Economic Engagement</h3>
                  <div className="footprint-stats">
                    <div className="footprint-stat">
                      <span className="stat-value">{globalFootprintData.economic.totalTradePartners}</span>
                      <span className="stat-label">Trade Partners</span>
                    </div>
                    <div className="footprint-stat">
                      <span className="stat-value">{globalFootprintData.economic.fdiDestinations}</span>
                      <span className="stat-label">FDI Destinations</span>
                    </div>
                    <div className="footprint-stat">
                      <span className="stat-value">{globalFootprintData.economic.investmentTreaties}</span>
                      <span className="stat-label">Investment Treaties</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Interactive World Map */}
              <div className="map-section">
                <h3>🗺️ Interactive World Map</h3>
                <div className="map-container">
                  <div className="world-map-placeholder">
                    <div className="map-content">
                      <h4>🌍 India's Global Engagement Map</h4>
                      <p>Interactive map showing India's diplomatic missions, trade partners, and strategic relationships around the world.</p>
                      <div className="map-features">
                        <div className="map-feature">
                          <span className="feature-icon">🏛️</span>
                          <span>Diplomatic Missions</span>
                        </div>
                        <div className="map-feature">
                          <span className="feature-icon">💰</span>
                          <span>Trade Partners</span>
                        </div>
                        <div className="map-feature">
                          <span className="feature-icon">🤝</span>
                          <span>Strategic Alliances</span>
                        </div>
                      </div>
                      <button className="explore-map-btn" onClick={() => setShowMap(true)}>Explore Map</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Dashboard Footer */}
          <div className="dashboard-footer">
            <div className="footer-note">
              <em><strong>Note:</strong> The data presented is currently under updation. Please note that the information may not be considered complete until the updates are finalized and stabilized. This should not be used for any legal purposes.</em>
            </div>
            <div className="footer-info">
              <span>Content Owned, updated and maintained by Bharat Pulse Dashboard</span>
              <span>Page last updated on: {new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive World Map Modal */}
      {showMap && (
        <InteractiveWorldMap onClose={() => setShowMap(false)} />
      )}
    </div>
  );
};

export default EngagementDashboard;
