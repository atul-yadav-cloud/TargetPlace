import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Apne backend ka URL yahan check karlein
});

// Har request ke sath automatic token bhejne ke liye middleware
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;