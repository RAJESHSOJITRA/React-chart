import axios from 'axios';
import { SUPERSET_CONFIG } from '../config/supersetConfig';

const api = axios.create({
  baseURL: SUPERSET_CONFIG.API_BASE_URL,
  withCredentials: true,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('superset_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const supersetService = {
  // Get guest token for embedding
  async getGuestToken(dashboardId, chartIds = []) {
    try {
      const response = await api.post(SUPERSET_CONFIG.GUEST_TOKEN_ENDPOINT, {
        resources: [
          {
            type: 'dashboard',
            id: dashboardId,
          },
          ...chartIds.map(id => ({
            type: 'chart',
            id,
          })),
        ],
        rls: [],
        user: {
          username: 'guest_user',
          first_name: 'Guest',
          last_name: 'User',
        },
      });
      return response.data.token;
    } catch (error) {
      console.error('Error getting guest token:', error);
      throw error;
    }
  },

  // Get dashboard data
  async getDashboard(dashboardId) {
    try {
      const response = await api.get(`${SUPERSET_CONFIG.DASHBOARD_ENDPOINT}${dashboardId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      throw error;
    }
  },

  // Get chart data
  async getChart(chartId) {
    try {
      const response = await api.get(`${SUPERSET_CONFIG.CHART_ENDPOINT}${chartId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching chart:', error);
      throw error;
    }
  },

  // Get chart data with query parameters
  async getChartData(chartId, params = {}) {
    try {
      const response = await api.get(`${SUPERSET_CONFIG.CHART_ENDPOINT}${chartId}/data/`, {
        params,
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching chart data:', error);
      throw error;
    }
  },

  // Login to Superset
  async login(username, password) {
    try {
      const response = await api.post('/api/v1/security/login', {
        username,
        password,
      });
      const token = response.data.access_token;
      localStorage.setItem('superset_token', token);
      return token;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  },

  // Logout from Superset
  async logout() {
    try {
      await api.post('/api/v1/security/logout');
      localStorage.removeItem('superset_token');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  },

  // Get current user
  async getCurrentUser() {
    try {
      const response = await api.get('/api/v1/security/me');
      return response.data;
    } catch (error) {
      console.error('Error fetching current user:', error);
      throw error;
    }
  },
};
