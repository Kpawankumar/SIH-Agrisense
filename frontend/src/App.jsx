import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { CropRecommendation } from './pages/CropRecommendation';
import { DiseaseDetection } from './pages/DiseaseDetection';
import { MarketAnalysis } from './pages/MarketAnalysis';
import { ChatBot } from './pages/ChatBot';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';

export function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/crop-recommendation" element={<CropRecommendation />} />
          <Route path="/disease-detection" element={<DiseaseDetection />} />
          <Route path="/market-analysis" element={<MarketAnalysis />} />
          <Route path="/chat" element={<ChatBot />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}


