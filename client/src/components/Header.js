import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <span className="icon">📊</span>
          Feasibility Report Generator
        </h1>
        <p className="header-subtitle">
          Comprehensive Business Feasibility Analysis for SMEs
        </p>
      </div>
    </header>
  );
};

export default Header;
