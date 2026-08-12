import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Menambahkan token ke header jika tersedia
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('shopee_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
