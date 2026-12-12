import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  health: () => api.get('/api/health'),
  
  auth: {
    register: (data) => api.post('/api/auth/register', data),
    login: (data) => api.post('/api/auth/login', data),
  },
  
  users: {
    me: () => api.get('/api/users/me'),
  },
  
  products: {
    getAll: () => api.get('/api/products'),
    search: (query) => api.get(`/api/products/search?q=${encodeURIComponent(query)}`),
  },
  
  orders: {
    getAll: () => api.get('/api/orders'),
  },
};

export default api;
