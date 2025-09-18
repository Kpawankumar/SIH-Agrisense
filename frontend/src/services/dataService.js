import { api } from './api';

export async function fetchMarketPrices(crop) {
  const { data } = await api.get(`/market/prices?crop=${encodeURIComponent(crop)}`);
  return data;
}

export async function fetchCropRecommendations(payload) {
  const { data } = await api.post('/crops/recommend', payload);
  return data;
}


