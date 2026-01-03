import React, { useState } from 'react';
import '../styles/FilterPanel.css';

const FilterPanel = ({ filters = [], onFilterChange }) => {
  const [filterValues, setFilterValues] = useState({});

  const handleFilterChange = (filterId, value) => {
    const newValues = { ...filterValues, [filterId]: value };
    setFilterValues(newValues);
    onFilterChange(newValues);
  };

  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      <div className="filters-container">
        {filters.map((filter) => (
          <div key={filter.id} className="filter-item">
            <label htmlFor={filter.id}>{filter.label}</label>
            {filter.type === 'select' ? (
              <select
                id={filter.id}
                value={filterValues[filter.id] || ''}
                onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                className="filter-select"
              >
                <option value="">All</option>
                {filter.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : filter.type === 'date' ? (
              <input
                id={filter.id}
                type="date"
                value={filterValues[filter.id] || ''}
                onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                className="filter-input"
              />
            ) : (
              <input
                id={filter.id}
                type="text"
                placeholder={filter.placeholder}
                value={filterValues[filter.id] || ''}
                onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                className="filter-input"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterPanel;
