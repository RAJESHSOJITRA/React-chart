import React, { useEffect, useState } from 'react';
import { supersetService } from '../services/supersetService';
import ChartCard from './ChartCard';
import '../styles/ChartGrid.css';

const ChartGrid = ({ chartIds = [], refreshInterval = 30000 }) => {
  const [charts, setCharts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        setLoading(true);
        const chartsData = await Promise.all(
          chartIds.map(id => supersetService.getChart(id))
        );
        setCharts(chartsData);
        setError(null);
      } catch (err) {
        setError('Failed to load charts');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCharts();

    // Set up auto-refresh if interval is specified
    let interval;
    if (refreshInterval > 0) {
      interval = setInterval(fetchCharts, refreshInterval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [chartIds, refreshInterval]);

  if (loading) {
    return (
      <div className="charts-loading">
        <div className="spinner"></div>
        <p>Loading charts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="charts-error">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="chart-grid">
      {charts.map((chart) => (
        <ChartCard key={chart.id} chart={chart} />
      ))}
    </div>
  );
};

export default ChartGrid;
