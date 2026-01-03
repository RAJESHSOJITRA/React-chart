import React from 'react';
import '../styles/Header.css';

const Header = ({ title = 'Analytics Dashboard', onRefresh }) => {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <h1>{title}</h1>
        <div className="header-actions">
          <button onClick={onRefresh} className="btn btn-refresh">
            🔄 Refresh
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
