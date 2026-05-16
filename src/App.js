import React, { useState } from 'react';

const API_KEY = '8481b233bf6ea11753556b5318fdb106';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `${API_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 404) {
          setError('City not found');
        } else if (data && data.message) {
          setError(data.message);
        } else {
          setError('Unable to fetch weather. Please try again.');
        }
        return;
      }

      setWeather({
        name: data.name,
        temperature: data.main.temp,
        condition: data.weather[0].description,
      });
    } catch (fetchError) {
      setError('Unable to fetch weather. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!city.trim()) {
      setError('City not found');
      setWeather(null);
      return;
    }

    await fetchWeather(city.trim());
  };

  return (
    <div className="App">
      <div className="weather-card">
        <h1>Weather Finder</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Enter city name"
            aria-label="City name"
          />
          <button type="submit">Search</button>
        </form>

        {loading && <p>Loading...</p>}
        {error && !loading && <p className="error-message">{error}</p>}

        {weather && !loading && !error && (
          <div className="weather-result">
            <h2>{weather.name}</h2>
            <p>Temperature: {weather.temperature} °C</p>
            <p>Condition: {weather.condition}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;