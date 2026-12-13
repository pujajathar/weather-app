
import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setloading] = useState(false);
  const [error, setError] = useState("");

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

        <button>Search</button>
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
