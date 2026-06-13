import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('agri_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  guest: () => api.post('/auth/guest'),
};

export const chatService = {
  sendMessage: (message, sessionId, language) =>
    api.post('/chat', { message, sessionId, language }),
  getSession: (sessionId) => api.get(`/chat/${sessionId}`),
  clearSession: (sessionId) => api.delete(`/chat/${sessionId}`),
};

export const cropService = {
  getAll: (params) => api.get('/crops', { params }),
  getOne: (name) => api.get(`/crops/${name}`),
};

export const weatherService = {
  getAdvisory: () => api.get('/weather/advisory'),
  getCurrent: (city, lat, lon) => {
    const params = lat && lon ? { lat, lon } : { city };
    return api.get('/weather/current', { params });
  },
};

export const calculatorService = {
  calculate: (data) => api.post('/calculator/yield', data),
  getCrops: () => api.get('/calculator/crops'),
};

export default api;
