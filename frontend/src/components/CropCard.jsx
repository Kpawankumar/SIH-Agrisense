import React from 'react';
import { Card } from './common/Card';

export function CropCard({ name, expectedYield, fertilizers = [] }) {
  return (
    <Card title={name} footer={`Expected yield: ${expectedYield} q/ha`}>
      <ul>
        {fertilizers.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </Card>
  );
}


