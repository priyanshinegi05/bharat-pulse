// API Configuration for Firebase Functions
const API_BASE_URL = process.env.REACT_APP_API_URL || 
  'https://us-central1-YOUR_PROJECT_ID.cloudfunctions.net/api';

export const API_ENDPOINTS = {
  news: `${API_BASE_URL}/news`,
  speeches: `${API_BASE_URL}/eam-speeches`,
  trade: `${API_BASE_URL}/trade`,
  globalFootprint: `${API_BASE_URL}/global-footprint`,
  health: `${API_BASE_URL}/health`
};

export default API_ENDPOINTS; 