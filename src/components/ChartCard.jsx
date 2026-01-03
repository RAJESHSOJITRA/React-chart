import React, { useEffect, useState } from 'react';
import { supersetService } from '../services/supersetService';
import '../styles/ChartCard.css';

const ChartCard = ({ chart }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        setLoading(true);
        const data = await supersetService.getChartData(chart.id);
        setChartData(data);
        setError(null);
      } catch (err) {
        setError('Failed to load chart data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [chart.id]);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>{chart.slice_name || `Chart ${chart.id}`}</h3>
        <p className="chart-description">{chart.description}</p>
      </div>

      <div className="chart-content">
        {loading && (
          <div className="chart-loading">
            <div className="spinner"></div>
            <p>Loading...</p>
          </div>
        )}

        {error && (
          <div className="chart-error">
            <p>{error}</p>
          </div>
        )}

        {chartData && !loading && (
          <div className="chart-data">
            <pre>{JSON.stringify(chartData, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartCard;
