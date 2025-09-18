export function formatWeather(data) {
  if (!data) return '-';
  return `${Math.round(data.temp)}°C, ${data.condition}`;
}


