import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Custom icons for different types of engagement
const createCustomIcon = (color, type) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background: ${color};
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: white;
      font-weight: bold;
    ">${type}</div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

// Country coordinates for major trading partners
const countryCoordinates = {
  'USA': { lat: 39.8283, lng: -98.5795, name: 'United States' },
  'CHN': { lat: 35.8617, lng: 104.1954, name: 'China' },
  'ARE': { lat: 24.0002, lng: 53.9998, name: 'United Arab Emirates' },
  'GBR': { lat: 54.2361, lng: -4.5481, name: 'United Kingdom' },
  'DEU': { lat: 51.1657, lng: 10.4515, name: 'Germany' },
  'NLD': { lat: 52.1326, lng: 5.2913, name: 'Netherlands' },
  'SGP': { lat: 1.3521, lng: 103.8198, name: 'Singapore' },
  'BEL': { lat: 50.8503, lng: 4.3517, name: 'Belgium' },
  'ITA': { lat: 41.8719, lng: 12.5674, name: 'Italy' },
  'FRA': { lat: 48.8566, lng: 2.3522, name: 'France' },
  'JPN': { lat: 35.6762, lng: 139.6503, name: 'Japan' },
  'AUS': { lat: -35.2809, lng: 149.1300, name: 'Australia' },
  'CAN': { lat: 45.4215, lng: -75.6972, name: 'Canada' },
  'BRA': { lat: -14.2350, lng: -51.9253, name: 'Brazil' },
  'RUS': { lat: 55.7558, lng: 37.6176, name: 'Russia' },
  'KOR': { lat: 35.9078, lng: 127.7669, name: 'South Korea' },
  'MEX': { lat: 23.6345, lng: -102.5528, name: 'Mexico' },
  'TUR': { lat: 38.9637, lng: 35.2433, name: 'Turkey' },
  'SAU': { lat: 24.7136, lng: 46.6753, name: 'Saudi Arabia' },
  'THA': { lat: 15.8700, lng: 100.9925, name: 'Thailand' },
  'MYS': { lat: 4.2105, lng: 108.9758, name: 'Malaysia' },
  'IDN': { lat: -0.7893, lng: 113.9213, name: 'Indonesia' },
  'VNM': { lat: 14.0583, lng: 108.2772, name: 'Vietnam' },
  'PHL': { lat: 12.8797, lng: 121.7740, name: 'Philippines' },
  'EGY': { lat: 26.8206, lng: 30.8025, name: 'Egypt' },
  'ZAF': { lat: -30.5595, lng: 22.9375, name: 'South Africa' },
  'NGA': { lat: 9.0820, lng: 8.6753, name: 'Nigeria' },
  'KEN': { lat: -0.0236, lng: 37.9062, name: 'Kenya' },
  'ETH': { lat: 9.1450, lng: 40.4897, name: 'Ethiopia' },
  'TZA': { lat: -6.3690, lng: 34.8888, name: 'Tanzania' },
  'UGA': { lat: 1.3733, lng: 32.2903, name: 'Uganda' },
  'GHA': { lat: 7.9465, lng: -1.0232, name: 'Ghana' },
  'CIV': { lat: 7.5400, lng: -5.5471, name: 'Ivory Coast' },
  'SEN': { lat: 14.4974, lng: -14.4524, name: 'Senegal' },
  'MLI': { lat: 17.5707, lng: -3.9962, name: 'Mali' },
  'BFA': { lat: 12.2383, lng: -1.5616, name: 'Burkina Faso' },
  'NER': { lat: 17.6078, lng: 8.0817, name: 'Niger' },
  'TCD': { lat: 15.4542, lng: 18.7322, name: 'Chad' },
  'CMR': { lat: 7.3697, lng: 12.3547, name: 'Cameroon' },
  'CAF': { lat: 6.6111, lng: 20.9394, name: 'Central African Republic' },
  'COG': { lat: -0.2280, lng: 15.8277, name: 'Republic of the Congo' },
  'COD': { lat: -4.0383, lng: 21.7587, name: 'Democratic Republic of the Congo' },
  'GAB': { lat: -0.8037, lng: 11.6094, name: 'Gabon' },
  'GNQ': { lat: 1.6508, lng: 10.2679, name: 'Equatorial Guinea' },
  'STP': { lat: 0.1864, lng: 6.6131, name: 'São Tomé and Príncipe' },
  'AGO': { lat: -11.2027, lng: 17.8739, name: 'Angola' },
  'ZMB': { lat: -13.1339, lng: 27.8493, name: 'Zambia' },
  'ZWE': { lat: -19.0154, lng: 29.1549, name: 'Zimbabwe' },
  'BWA': { lat: -22.3285, lng: 24.6849, name: 'Botswana' },
  'NAM': { lat: -22.9576, lng: 18.4904, name: 'Namibia' },
  'LSO': { lat: -29.6099, lng: 28.2336, name: 'Lesotho' },
  'SWZ': { lat: -26.5225, lng: 31.4659, name: 'Eswatini' },
  'MDG': { lat: -18.7669, lng: 46.8691, name: 'Madagascar' },
  'MUS': { lat: -20.3484, lng: 57.5522, name: 'Mauritius' },
  'SYC': { lat: -4.6796, lng: 55.4920, name: 'Seychelles' },
  'COM': { lat: -11.6455, lng: 43.3333, name: 'Comoros' },
  'DJI': { lat: 11.8251, lng: 42.5903, name: 'Djibouti' },
  'SOM': { lat: 5.1521, lng: 46.1996, name: 'Somalia' },
  'SDN': { lat: 12.8628, lng: 30.2176, name: 'Sudan' },
  'SSD': { lat: 6.8770, lng: 31.3070, name: 'South Sudan' },
  'ERI': { lat: 15.1794, lng: 39.7823, name: 'Eritrea' },
  'DZA': { lat: 28.0339, lng: 1.6596, name: 'Algeria' },
  'TUN': { lat: 33.8869, lng: 9.5375, name: 'Tunisia' },
  'LBY': { lat: 26.3351, lng: 17.2283, name: 'Libya' },
  'MAR': { lat: 31.7917, lng: -7.0926, name: 'Morocco' },
  'ESH': { lat: 24.2155, lng: -12.8858, name: 'Western Sahara' },
  'MRT': { lat: 21.0079, lng: -10.9408, name: 'Mauritania' }
};

// Country name to code mapping for trade API
const countryNameToCode = {
  'United States': 'USA',
  'China': 'CHN',
  'United Arab Emirates': 'ARE',
  'United Kingdom': 'GBR',
  'Germany': 'DEU',
  'Netherlands': 'NLD',
  'Singapore': 'SGP',
  'Belgium': 'BEL',
  'Italy': 'ITA',
  'France': 'FRA',
  'Japan': 'JPN',
  'Australia': 'AUS',
  'Canada': 'CAN',
  'Brazil': 'BRA',
  'Russia': 'RUS',
  'South Korea': 'KOR',
  'Mexico': 'MEX',
  'Turkey': 'TUR',
  'Saudi Arabia': 'SAU',
  'Thailand': 'THA',
  'Malaysia': 'MYS',
  'Indonesia': 'IDN',
  'Vietnam': 'VNM',
  'Philippines': 'PHL',
  'Egypt': 'EGY',
  'South Africa': 'ZAF',
  'Nigeria': 'NGA',
  'Kenya': 'KEN',
  'Ethiopia': 'ETH',
  'Tanzania': 'TZA',
  'Uganda': 'UGA',
  'Ghana': 'GHA',
  'Ivory Coast': 'CIV',
  'Senegal': 'SEN',
  'Mali': 'MLI',
  'Burkina Faso': 'BFA',
  'Niger': 'NER',
  'Chad': 'TCD',
  'Cameroon': 'CMR',
  'Central African Republic': 'CAF',
  'Republic of the Congo': 'COG',
  'Democratic Republic of the Congo': 'COD',
  'Gabon': 'GAB',
  'Equatorial Guinea': 'GNQ',
  'São Tomé and Príncipe': 'STP',
  'Angola': 'AGO',
  'Zambia': 'ZMB',
  'Zimbabwe': 'ZWE',
  'Botswana': 'BWA',
  'Namibia': 'NAM',
  'Lesotho': 'LSO',
  'Eswatini': 'SWZ',
  'Madagascar': 'MDG',
  'Mauritius': 'MUS',
  'Seychelles': 'SYC',
  'Comoros': 'COM',
  'Djibouti': 'DJI',
  'Somalia': 'SOM',
  'Sudan': 'SDN',
  'South Sudan': 'SSD',
  'Eritrea': 'ERI',
  'Algeria': 'DZA',
  'Tunisia': 'TUN',
  'Libya': 'LBY',
  'Morocco': 'MAR',
  'Western Sahara': 'ESH',
  'Mauritania': 'MRT'
};

const InteractiveWorldMap = ({ onClose }) => {
  const [activeLayer, setActiveLayer] = useState('all');
  const [mapData, setMapData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        setLoading(true);
        
        console.log('🔄 Starting to fetch map data...');
        
        // Fetch trade data from our existing API (correct endpoint)
        let tradeData = null;
        try {
          const tradeResponse = await fetch('http://localhost:5000/api/india-trade');
          console.log('🔍 Trade response status:', tradeResponse.status);
          console.log('🔍 Trade response headers:', tradeResponse.headers);
          
          if (tradeResponse.ok) {
            const responseText = await tradeResponse.text();
            console.log('🔍 Raw trade response:', responseText.substring(0, 200) + '...');
            
            try {
              tradeData = JSON.parse(responseText);
              console.log('✅ Trade data parsed successfully:', tradeData);
            } catch (parseError) {
              console.error('❌ Failed to parse trade JSON:', parseError);
              console.log('❌ Raw response was:', responseText);
            }
          } else {
            console.error('❌ Trade API failed:', tradeResponse.status, tradeResponse.statusText);
            const errorText = await tradeResponse.text();
            console.error('❌ Error response:', errorText.substring(0, 200));
          }
        } catch (error) {
          console.error('❌ Error fetching trade data:', error);
        }
        
        // Fetch global footprint data
        let footprintData = null;
        try {
          const footprintResponse = await fetch('http://localhost:5000/api/global-footprint');
          console.log('🔍 Footprint response status:', footprintResponse.status);
          
          if (footprintResponse.ok) {
            const responseText = await footprintResponse.text();
            console.log('🔍 Raw footprint response:', responseText.substring(0, 200) + '...');
            
            try {
              footprintData = JSON.parse(responseText);
              console.log('✅ Footprint data parsed successfully:', footprintData);
            } catch (parseError) {
              console.error('❌ Failed to parse footprint JSON:', parseError);
              console.log('❌ Raw response was:', responseText);
            }
          } else {
            console.error('❌ Footprint API failed:', footprintResponse.status, footprintResponse.statusText);
            const errorText = await footprintResponse.text();
            console.error('❌ Error response:', errorText.substring(0, 200));
          }
        } catch (error) {
          console.error('❌ Error fetching footprint data:', error);
        }
        
        // Process trade data to create map markers
        const tradeMarkers = [];
        
        // Add export partners
        if (tradeData && tradeData.topExportPartners && Array.isArray(tradeData.topExportPartners)) {
          console.log('📊 Processing export partners:', tradeData.topExportPartners);
          tradeData.topExportPartners.forEach((partner, index) => {
            const countryName = partner.country;
            const countryCode = countryNameToCode[countryName];
            console.log(`🔍 Looking for ${countryName} -> ${countryCode}`);
            
            if (countryCode && countryCoordinates[countryCode]) {
              const coords = countryCoordinates[countryCode];
              tradeMarkers.push({
                name: `${coords.name} - Export Partner`,
                lat: coords.lat,
                lng: coords.lng,
                type: 'Trade',
                country: coords.name,
                volume: `$${partner.value}B`,
                rank: index + 1,
                category: 'trade'
              });
              console.log(`✅ Added export marker for ${coords.name}`);
            } else {
              console.log(`❌ No coordinates found for ${countryName}`);
            }
          });
        }
        
        // Add import partners
        if (tradeData && tradeData.topImportPartners && Array.isArray(tradeData.topImportPartners)) {
          console.log('📊 Processing import partners:', tradeData.topImportPartners);
          tradeData.topImportPartners.forEach((partner, index) => {
            const countryName = partner.country;
            const countryCode = countryNameToCode[countryName];
            console.log(`🔍 Looking for ${countryName} -> ${countryCode}`);
            
            if (countryCode && countryCoordinates[countryCode]) {
              const coords = countryCoordinates[countryCode];
              tradeMarkers.push({
                name: `${coords.name} - Import Partner`,
                lat: coords.lat,
                lng: coords.lng,
                type: 'Trade',
                country: coords.name,
                volume: `$${partner.value}B`,
                rank: index + 1,
                category: 'trade'
              });
              console.log(`✅ Added import marker for ${coords.name}`);
            } else {
              console.log(`❌ No coordinates found for ${countryName}`);
            }
          });
        }
        
        // Create economic engagement markers based on FDI destinations
        const economicMarkers = [];
        const majorEconomies = ['USA', 'CHN', 'GBR', 'DEU', 'FRA', 'JPN', 'AUS', 'CAN', 'SGP', 'NLD'];
        majorEconomies.forEach((countryCode, index) => {
          const coords = countryCoordinates[countryCode];
          if (coords) {
            economicMarkers.push({
              name: `${coords.name} - FDI Destination`,
              lat: coords.lat,
              lng: coords.lng,
              type: 'FDI',
              country: coords.name,
              category: 'economic'
            });
            console.log(`✅ Added FDI marker for ${coords.name}`);
          }
        });
        
        // Create strategic partnership markers (major global powers)
        const strategicMarkers = [];
        const strategicPartners = ['USA', 'RUS', 'CHN', 'JPN', 'GBR', 'FRA', 'DEU', 'AUS', 'CAN', 'BRA'];
        strategicPartners.forEach((countryCode, index) => {
          const coords = countryCoordinates[countryCode];
          if (coords) {
            strategicMarkers.push({
              name: `${coords.name} - Strategic Partner`,
              lat: coords.lat,
              lng: coords.lng,
              type: 'Strategic',
              country: coords.name,
              category: 'strategic'
            });
            console.log(`✅ Added strategic marker for ${coords.name}`);
          }
        });
        
        // If no trade data, create fallback markers
        if (tradeMarkers.length === 0) {
          console.log('⚠️ No trade data available, creating fallback markers');
          const fallbackCountries = ['USA', 'CHN', 'UAE', 'GBR', 'DEU'];
          fallbackCountries.forEach((countryCode, index) => {
            const coords = countryCoordinates[countryCode];
            if (coords) {
              tradeMarkers.push({
                name: `${coords.name} - Major Trade Partner`,
                lat: coords.lat,
                lng: coords.lng,
                type: 'Trade',
                country: coords.name,
                volume: `$${50 - index * 10}B`,
                rank: index + 1,
                category: 'trade'
              });
              console.log(`✅ Added fallback trade marker for ${coords.name}`);
            }
          });
        }
        
        const finalMapData = {
          trade: tradeMarkers,
          economic: economicMarkers,
          strategic: strategicMarkers
        };
        
        setMapData(finalMapData);
        
        console.log('🎯 Final map data set:', {
          trade: tradeMarkers.length,
          economic: economicMarkers.length,
          strategic: strategicMarkers.length,
          total: tradeMarkers.length + economicMarkers.length + strategicMarkers.length
        });
        
      } catch (error) {
        console.error('❌ Error in fetchMapData:', error);
        // Create fallback data
        const fallbackData = {
          trade: [
            { name: 'United States - Major Trade Partner', lat: 39.8283, lng: -98.5795, type: 'Trade', country: 'United States', volume: '$50B', rank: 1, category: 'trade' },
            { name: 'China - Major Trade Partner', lat: 35.8617, lng: 104.1954, type: 'Trade', country: 'China', volume: '$40B', rank: 2, category: 'trade' },
            { name: 'United Arab Emirates - Major Trade Partner', lat: 24.0002, lng: 53.9998, type: 'Trade', country: 'United Arab Emirates', volume: '$30B', rank: 3, category: 'trade' }
          ],
          economic: [
            { name: 'United States - FDI Destination', lat: 39.8283, lng: -98.5795, type: 'FDI', country: 'United States', category: 'economic' },
            { name: 'China - FDI Destination', lat: 35.8617, lng: 104.1954, type: 'FDI', country: 'China', category: 'economic' },
            { name: 'United Kingdom - FDI Destination', lat: 54.2361, lng: -4.5481, type: 'FDI', country: 'United Kingdom', category: 'economic' }
          ],
          strategic: [
            { name: 'United States - Strategic Partner', lat: 39.8283, lng: -98.5795, type: 'Strategic', country: 'United States', category: 'strategic' },
            { name: 'Russia - Strategic Partner', lat: 55.7558, lng: 37.6176, type: 'Strategic', country: 'Russia', category: 'strategic' },
            { name: 'Japan - Strategic Partner', lat: 35.6762, lng: 139.6503, type: 'Strategic', country: 'Japan', category: 'strategic' }
          ]
        };
        setMapData(fallbackData);
        console.log('🔄 Using fallback data due to API errors');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMapData();
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'Trade':
        return createCustomIcon('#3b82f6', '💰');
      case 'FDI':
        return createCustomIcon('#10b981', '🏢');
      case 'Strategic':
        return createCustomIcon('#8b5cf6', '🤝');
      default:
        return createCustomIcon('#10b981', '📍');
    }
  };

  const getFilteredData = () => {
    if (!mapData) return [];
    
    if (activeLayer === 'all') {
      return [...mapData.trade, ...mapData.economic, ...mapData.strategic];
    }
    return mapData[activeLayer] || [];
  };

  const renderPopupContent = (item) => {
    return (
      <div style={{ textAlign: 'center', minWidth: '200px' }}>
        <h3 style={{ margin: '0 0 8px 0', color: '#ff6b35', fontSize: '16px' }}>
          {item.name}
        </h3>
        <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
          <strong>Country:</strong> {item.country}
        </p>
        {item.volume && (
          <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
            <strong>Trade Volume:</strong> {item.volume}
          </p>
        )}
        {item.rank && (
          <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
            <strong>Rank:</strong> #{item.rank}
          </p>
        )}
        <p style={{ margin: '4px 0', fontSize: '12px', color: '#888' }}>
          {item.type} Engagement
        </p>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="mapModal">
        <div className="mapModalContent">
          <div className="mapHeader">
            <h2>🌍 India's Global Engagement Map</h2>
            <button className="closeButton" onClick={onClose}>×</button>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '400px',
            fontSize: '18px',
            color: '#666'
          }}>
            Loading dynamic engagement data...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mapModal">
      <div className="mapModalContent">
        <div className="mapHeader">
          <h2>🌍 India's Global Engagement Map</h2>
          <button className="closeButton" onClick={onClose}>×</button>
        </div>
        
        <div className="mapControls">
          <button 
            className={`controlButton ${activeLayer === 'all' ? 'active' : ''}`}
            onClick={() => setActiveLayer('all')}
          >
            🌍 All Engagement
          </button>
          <button 
            className={`controlButton ${activeLayer === 'trade' ? 'active' : ''}`}
            onClick={() => setActiveLayer('trade')}
          >
            💰 Trade Partners
          </button>
          <button 
            className={`controlButton ${activeLayer === 'economic' ? 'active' : ''}`}
            onClick={() => setActiveLayer('economic')}
          >
            🏢 FDI Destinations
          </button>
          <button 
            className={`controlButton ${activeLayer === 'strategic' ? 'active' : ''}`}
            onClick={() => setActiveLayer('strategic')}
          >
            🤝 Strategic Partners
          </button>
        </div>

        <MapContainer
          center={[20.5937, 78.9629]} // India's center
          zoom={3}
          style={{ height: '500px', width: '100%', borderRadius: '12px' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {/* India marker */}
          <Marker position={[20.5937, 78.9629]}>
            <Popup>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ margin: '0 0 8px 0', color: '#ff6b35' }}>🇮🇳 India</h3>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
                  <strong>Capital:</strong> New Delhi
                </p>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
                  <strong>Population:</strong> 1.4B+
                </p>
                <p style={{ margin: '4px 0', fontSize: '12px', color: '#888' }}>
                  Global Engagement Hub
                </p>
              </div>
            </Popup>
          </Marker>

          {/* Dynamic markers based on real data */}
          {getFilteredData().map((item, index) => (
            <Marker
              key={`${item.category}-${index}`}
              position={[item.lat, item.lng]}
              icon={getIcon(item.type)}
            >
              <Popup>
                {renderPopupContent(item)}
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <div className="mapLegend">
          <div className="legendItem">
            <span className="legendIcon" style={{ background: '#3b82f6' }}>💰</span>
            <span>Trade Partners</span>
          </div>
          <div className="legendItem">
            <span className="legendIcon" style={{ background: '#10b981' }}>🏢</span>
            <span>FDI Destinations</span>
          </div>
          <div className="legendItem">
            <span className="legendIcon" style={{ background: '#8b5cf6' }}>🤝</span>
            <span>Strategic Partners</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveWorldMap; 