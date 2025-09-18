import React from 'react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <section>
      <h1>Welcome to Agri Sense AI</h1>
      <p>Select a feature to get started:</p>
      <ul>
        <li><Link to="/crop-recommendation">Crop Recommendation</Link></li>
        <li><Link to="/disease-detection">Disease Detection</Link></li>
        <li><Link to="/market-prices">Market Prices</Link></li>
      </ul>
    </section>
  );
}


