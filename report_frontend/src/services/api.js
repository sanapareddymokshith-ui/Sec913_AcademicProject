import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:8000',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const authAPI = {
  login: (username, password) => API.post('/api/auth/login', { username, password }),
  signup: (data) => API.post('/api/auth/signup', data),
};

export const reportAPI = {
  getDashboardConfig: (context = {}) => API.get('/api/dashboard/config', { params: context }),
  getTemplates: () => API.get('/api/reports/templates'),
  createReport: (data) => API.post('/api/reports/create', data),
  getHistory: (context = {}) => API.get('/api/reports/history', { params: context }),
  getReportDetails: (id, context = {}) => API.get(`/api/reports/${id}`, { params: context }),
  deleteReport: (id, context = {}) => API.delete(`/api/reports/${id}`, { params: context }),
  semanticSearch: (query) => API.post('/api/search/semantic', { query }),
  getAnalytics: () => API.get('/api/analytics/summary'),
};

export default API;
