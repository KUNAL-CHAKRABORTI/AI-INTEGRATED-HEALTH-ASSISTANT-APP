// Centralized Axios instance for API calls
// - Uses Vite env `VITE_API_URL` at build time (set this in Vercel/Render env vars)
// - Falls back to localhost for local development
// - Attaches Authorization header automatically if a token exists in localStorage
// - Provides simple error logging and keeps errors flowing to callers
import axios from 'axios';

const DEFAULT_FALLBACK = 'http://localhost:5001';
const API_ROOT = import.meta.env.VITE_API_URL || DEFAULT_FALLBACK;

if (!import.meta.env.VITE_API_URL) {
  // Helpful dev-time warning — will not expose secrets
  // In production builds (Vercel) set VITE_API_URL to your Render backend URL
  // e.g. https://your-backend.onrender.com
  // eslint-disable-next-line no-console
  console.warn('[api] VITE_API_URL is not set. Using fallback:', DEFAULT_FALLBACK);
}

const api = axios.create({
  baseURL: API_ROOT,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Attach token automatically to outgoing requests when present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // eslint-disable-next-line no-param-reassign
    config.headers = config.headers || {};
    // Add Bearer token
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Centralized response error handling (logs + pass-through)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log helpful info for debugging; callers still receive the error
    // eslint-disable-next-line no-console
    console.error('[api] response error:', error?.response?.status, error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
