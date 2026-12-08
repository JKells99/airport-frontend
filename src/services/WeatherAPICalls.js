import { WEATHER_API_URL,GEOCODING_API_URL } from './config';

const WMO_CODES = {
  0: { desc: 'Clear sky', icon: '☀️' },
  1: { desc: 'Mainly clear', icon: '🌤️' },
  2: { desc: 'Partly cloudy', icon: '⛅' },
  3: { desc: 'Overcast', icon: '☁️' },
  45: { desc: 'Fog', icon: '🌫️' },
  48: { desc: 'Rime fog', icon: '🌫️' },
  51: { desc: 'Light drizzle', icon: '🌦️' },
  53: { desc: 'Moderate drizzle', icon: '🌦️' },
  55: { desc: 'Dense drizzle', icon: '🌧️' },
  61: { desc: 'Slight rain', icon: '🌧️' },
  63: { desc: 'Moderate rain', icon: '🌧️' },
  65: { desc: 'Heavy rain', icon: '🌧️' },
  71: { desc: 'Slight snow', icon: '🌨️' },
  73: { desc: 'Moderate snow', icon: '🌨️' },
  75: { desc: 'Heavy snow', icon: '❄️' },
  80: { desc: 'Slight showers', icon: '🌦️' },
  81: { desc: 'Moderate showers', icon: '🌧️' },
  82: { desc: 'Violent showers', icon: '🌧️' },
  95: { desc: 'Thunderstorm', icon: '⛈️' },
  96: { desc: 'Thunderstorm + hail', icon: '⛈️' },
  99: { desc: 'Thunderstorm + heavy hail', icon: '⛈️' },
};

async function geocode(query) {
  const res = await fetch(
    `${GEOCODING_API_URL}/v1/search?name=${encodeURIComponent(query)}&count=1`
  );
  if (!res.ok) throw new Error('Geocoding failed');
  const data = await res.json();
  if (!data.results?.length) return null;
  const { latitude, longitude, name } = data.results[0];
  return { lat: latitude, lon: longitude, city: name };
}

export async function fetchWeather(airportName) {
  const location = await geocode(airportName);
  if (!location) return null;

  const params = new URLSearchParams({
    latitude: location.lat,
    longitude: location.lon,
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_gusts_10m',
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    timezone: 'auto',
  });

  const res = await fetch(`${WEATHER_API_URL}/v1/forecast?${params}`);
  if (!res.ok) throw new Error('Weather fetch failed');
  const data = await res.json();

  const current = data.current;
  const wmo = WMO_CODES[current.weather_code] || { desc: 'Unknown', icon: '❓' };

  return {
    city: location.city,
    temperature: Math.round(current.temperature_2m),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    windGusts: Math.round(current.wind_gusts_10m),
    description: wmo.desc,
    icon: wmo.icon,
  };
}
