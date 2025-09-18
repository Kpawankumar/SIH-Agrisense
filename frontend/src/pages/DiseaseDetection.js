import React from 'react';
import { DiseaseDetector } from '../components/DiseaseDetector';

export function DiseaseDetection() {
  function analyze(file) {
    console.log('Analyze image file', file);
  }
  return (
    <section>
      <h2>Disease Detection</h2>
      <DiseaseDetector onAnalyze={analyze} />
    </section>
  );
}


