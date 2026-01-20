import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '../constants/config';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable httpOnly cookie sending
});

// Request interceptor - Add userId header and JWT token via httpOnly cookie
api.interceptors.request.use(
  (config) => {
    // Add userId header if user is logged in
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        if (user && user.id) {
          config.headers['userId'] = user.id;
        }
      } catch (error) {
        console.error('Error parsing stored user:', error);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Handle 401 Unauthorized - redirect to login
      if (error.response.status === 401) {
        // Clear localStorage user data
        localStorage.removeItem(STORAGE_KEYS.USER);
        // Cookie will be cleared by server
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
