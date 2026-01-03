import React, { useEffect, useState } from 'react';
import { supersetService } from '../services/supersetService';
import { SUPERSET_CONFIG } from '../config/supersetConfig';
// import '../styles/DashboardEmbed.css';

const DashboardEmbed = ({ dashboardId, height = '800px' }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        setLoading(true);
        const guestToken = await supersetService.getGuestToken(dashboardId);
        setToken(guestToken);
        setError(null);
      } catch (err) {
        setError('Failed to load dashboard. Please check your Superset configuration.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchToken();
  }, [dashboardId]);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>{error}</p>
      </div>
    );
  }

  const embedUrl = `${SUPERSET_CONFIG.SUPERSET_URL}/embedded/dashboard/${dashboardId}?guest_token=${token}`;

  return (
    <div className="dashboard-embed-container">
      <iframe
        title={`Dashboard ${dashboardId}`}
        src={embedUrl}
        width="100%"
        height={height}
        frameBorder="0"
        allowFullScreen
        className="dashboard-iframe"
      />
    </div>
  );
};

export default DashboardEmbed;
