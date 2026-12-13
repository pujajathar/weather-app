
import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setloading] = useState(false);
  const [error, setError] = useState("");

   // Fetches current weather when the user searches
  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Gets the API key from the .env file
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

      if (!API_KEY) {
        throw new Error("API key is missing. Check your .env file.");
      }

      // Sends a request to OpenWeather
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      // Handles unsuccessful API responses
      if (!response.ok) {
        throw new Error(
          response.status === 404
            ? "City not found. Try another city."
            : `Weather request failed (${response.status}). Check your API key.`
        );
      }

      // Converts the response into JSON
      const data = await response.json();

      // Saves the weather data
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      // Stops the loading state
      setLoading(false);
    }
  };

  return (
    <div className="weather-app">
      <h1>🌤️ Weather App</h1>

      <p>Check current weather and 5-day forecast</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={searchWeather} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <div className="current-weather">
        <h2>Current Weather</h2>
        <h1>☀️  -- °C</h1>
        <p>City name</p>
        <p>Weather condition</p>

        <div className="weather-details">
          <p>💧 Humidity: -- %</p>
          <p>💨 Wind Speed: -- km/h</p>
        </div>
      </div>

      <div className="forecast">
        <h2>5-Day Forecast</h2>

        <div className="forecast-list">
          <div className="forecast-card">
            <h3>Day 1</h3>
            <h2>☀️</h2>
            <p>-- °C</p>
          </div>

          <div className="forecast-card">
            <h3>Day 2</h3>
            <h2>🌤️</h2>
            <p>-- °C</p>
          </div>

          <div className="forecast-card">
            <h3>Day 3</h3>
            <h2>🌧️</h2>
            <p>-- °C</p>
          </div>

          <div className="forecast-card">
            <h3>Day 4</h3>
            <h2>⛅</h2>
            <p>-- °C</p>
          </div>

          <div className="forecast-card">
            <h3>Day 5</h3>
            <h2>☀️</h2>
            <p>-- °C</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
