import React from 'react';
import { CropCard } from '../components/CropCard';

export function CropRecommendation() {
  const sample = [
    { name: 'Wheat', expectedYield: 32, fertilizers: ['Urea', 'DAP'] },
    { name: 'Rice', expectedYield: 28, fertilizers: ['NPK', 'Zinc'] }
  ];
  return (
    <section>
      <h2>Crop Recommendation</h2>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {sample.map((c) => (
          <CropCard key={c.name} {...c} />
        ))}
      </div>
    </section>
  );
}


