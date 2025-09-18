import React from 'react';
import { Card } from '../components/common/Card';

export function Dashboard() {
  return (
    <section>
      <h2>Dashboard</h2>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        <Card title="Weather">Today's forecast for your farm.</Card>
        <Card title="Soil">Soil moisture and nutrients overview.</Card>
        <Card title="Alerts">Irrigation and disease alerts.</Card>
      </div>
    </section>
  );
}


