import React from 'react';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="brand">
          <img src="/logo.png" alt="AgriSense AI" height="28" />
          <strong>AgriSense AI</strong>
        </div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/crop-recommendation">Crops</Link>
          <Link to="/disease-detection">Diseases</Link>
          <Link to="/market-analysis">Market</Link>
          <Link to="/chat">Chat</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}


