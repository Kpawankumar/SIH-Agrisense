import React, { useState } from 'react';

export function DiseaseDetector({ onAnalyze }) {
  const [file, setFile] = useState(null);

  function handleChange(e) {
    setFile(e.target.files?.[0] ?? null);
  }

  function handleAnalyze() {
    if (file && onAnalyze) onAnalyze(file);
  }

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleChange} />
      <button onClick={handleAnalyze}>Analyze</button>
    </div>
  );
}


