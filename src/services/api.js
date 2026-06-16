// services/api.js
import axios from 'axios';
import API_CONFIG from '../config/apiConfig'; 

const api = axios.create({
  // Ajout dynamique du préfixe v1 pour correspondre à la configuration d'app.js du backend
  baseURL: `${API_CONFIG.BASE_URL}/api/v1`, 
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

api.interceptors.request.use(
  async (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;