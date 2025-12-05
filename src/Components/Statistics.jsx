import React from 'react';
import './Statistics.css';

const Statistics = () => {
  return (
    <div className="static-container">
      <div className="static-content">
        <div className="static-stat-item">
          <h2 className="static-number">100+</h2>
          <p className="static-label">Active Clients</p>
        </div>

        <div className="static-stat-item">
          <h2 className="static-number">99.9%</h2>
          <p className="static-label">Service Reliability</p>
        </div>

        <div className="static-stat-item">
          <h2 className="static-number">5+</h2>
          <p className="static-label">Locations</p>
        </div>
      </div>
    </div>
  );
};

export default Statistics;