// Apache Superset Configuration
export const SUPERSET_CONFIG = {
  // Replace with your Superset instance URL
  SUPERSET_URL: process.env.REACT_APP_SUPERSET_URL || 'http://localhost:8088',
  
  // API endpoints
  API_BASE_URL: process.env.REACT_APP_SUPERSET_URL || 'http://localhost:8088',
  
  // Guest token endpoint (for public dashboards)
  GUEST_TOKEN_ENDPOINT: '/api/v1/security/guest_token/',
  
  // Dashboard endpoint
  DASHBOARD_ENDPOINT: '/api/v1/dashboard/',
  
  // Chart endpoint
  CHART_ENDPOINT: '/api/v1/chart/',
};

// Default dashboard configuration
export const DASHBOARD_CONFIG = {
  // Dashboard ID to embed
  dashboardId: process.env.REACT_APP_DASHBOARD_ID || 1,
  
  // Chart IDs to display
  chartIds: process.env.REACT_APP_CHART_IDS ? 
    process.env.REACT_APP_CHART_IDS.split(',').map(id => parseInt(id)) : 
    [1, 2, 3],
  
  // Refresh interval in milliseconds (0 = no auto-refresh)
  refreshInterval: 30000,
  
  // Enable filters
  enableFilters: true,
  
  // Enable drill-down
  enableDrilldown: true,
};
