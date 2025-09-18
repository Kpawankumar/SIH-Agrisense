import React from 'react';
import { MarketChart } from '../components/MarketChart';

export function MarketAnalysis() {
  const data = [
    { date: 'Jan', price: 24 },
    { date: 'Feb', price: 26 },
    { date: 'Mar', price: 25 },
    { date: 'Apr', price: 29 }
  ];
  return (
    <section>
      <h2>Market Analysis</h2>
      <MarketChart data={data} />
    </section>
  );
}


