import axios from 'axios';

const getApiUrl = () => {
  // Environment variable from Vite
  const viteApiUrl = import.meta.env.VITE_API_URL;
  
  // Default to localhost for development
  return viteApiUrl || 'http://localhost:5000/api';
};

const api = axios.create({
  baseURL: getApiUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
