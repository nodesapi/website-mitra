import axios from 'axios';

// Base URL for API calls
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

// Base URL for Assets
export const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:3000';

// SafarTrust Main Website URL
export const SAFARTRUST_URL = import.meta.env.VITE_SAFARTRUST_URL || 'http://localhost:3001';

// Axios Instance
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'x-api-key': import.meta.env.VITE_API_KEY || 'st_live_amanahsafar123',
  },
});

// Helper for formatting asset URLs
export const getAssetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) return path;
  return `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

// Trust Badge Theme Configuration
export const WIDGET_THEME = import.meta.env.VITE_WIDGET_THEME || 'dark';
