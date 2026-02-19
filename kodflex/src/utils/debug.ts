// Debug utility to test API connectivity
import axios from 'axios';

const API_KEY = '2ac243714eb51a261560fde07afdfaf1';
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
  timeout: 10000,
});

export const testTMDBConnection = async () => {
  console.log('Testing TMDB API connection...');
  console.log('API Key:', API_KEY);
  console.log('Base URL:', BASE_URL);
  
  try {
    const response = await api.get('/trending/movie/week');
    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers);
    
    if (response.status !== 200) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = response.data;
    console.log('API Response:', data);
    console.log('Movies count:', data.results?.length || 0);
    
    return data;
  } catch (error) {
    console.error('API Test Error:', error);
    return null;
  }
};

export const logDebugInfo = () => {
  console.log('=== KodFlix Debug Info ===');
  console.log('Environment:', process.env.NODE_ENV);
  console.log('Current URL:', window.location.href);
  console.log('User Agent:', navigator.userAgent);
  console.log('========================');
};
