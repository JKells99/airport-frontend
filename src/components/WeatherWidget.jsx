import { useState, useEffect } from 'react';
import { fetchWeather } from '../services/WeatherAPICalls';

export default function WeatherWidget({ airportName }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!airportName) return;
    setLoading(true);
    setError(null);
    fetchWeather(airportName)
      .then(data => {
        setWeather(data);
        if (!data) setError('No weather data available');
      })
      .catch(() => setError('Could not load weather'))
      .finally(() => setLoading(false));
  }, [airportName]);

  if (loading) return <div className="weather-widget weather-loading">Loading weather...</div>;
  if (error) return <div className="weather-widget weather-error">{error}</div>;
  if (!weather) return null;

  return (
    <div className="weather-widget">
      <div className="weather-icon">{weather.icon}</div>
      <div className="weather-main">
        <span className="weather-temp">{weather.temperature}°F</span>
        <span className="weather-desc">{weather.description}</span>
      </div>
      <div className="weather-details">
        <span className="weather-detail">💧 {weather.humidity}%</span>
        <span className="weather-detail">💨 {weather.windSpeed} mph</span>
        {weather.windGusts > weather.windSpeed + 5 && (
          <span className="weather-detail weather-gusts">Gusts {weather.windGusts} mph</span>
        )}
      </div>
      <div className="weather-city">{weather.city}</div>
    </div>
  );
}
