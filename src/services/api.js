/**
 * Axios instance for API requests
 */

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_OMDB_BASE_URL || 'https://www.omdbapi.com',
  params: {
    apikey: import.meta.env.VITE_OMDB_API_KEY || 'b5a32810',
  },
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);

export default api;
