
import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Stores the 5-day forecast data
const [forecast, setForecast] = useState([]);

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

    // Fetches 5-day forecast data in 3-hour intervals
  const forecastResponse = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  // Checks whether the forecast request was successful
  if (!forecastResponse.ok) {
    throw new Error("Unable to fetch forecast data.");
  }

  // Converts forecast response into JSON
  const forecastData = await forecastResponse.json();

  // Saves the forecast list
  setForecast(forecastData.list);

      // Saves the weather data
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      // Stops the loading state
      setLoading(false);
    }
  };

  // Groups forecast entries by date
const dailyForecast = Object.values(
  forecast.reduce((days, item) => {
    const date = item.dt_txt.split(" ")[0];

    // Creates a group for each date
    if (!days[date]) {
      days[date] = [];
    }

    // Adds forecast entry to its date
    days[date].push(item);

    return days;
  }, {})
).slice(0, 5);

  return (
    <div className="weather-app">
      <h1>🌤️ Weather App</h1>

      <p>Check current weather and 5-day forecast</p>

      <form
  className="search-box"
  onSubmit={(e) => {
    e.preventDefault();
    searchWeather();
  }}
>
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

       <button type="submit" disabled={loading}>
  {loading ? "Searching..." : "Search"}
</button>
      </form>

       {error && <p className="error-message">{error}</p>}

      {weather && (
        <div className="current-weather">
          <h2>Current Weather</h2>

          <h1>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
            {Math.round(weather.main.temp)} °C
          </h1>

          <p>
            {weather.name}, {weather.sys.country}
          </p>

          <p>{weather.weather[0].description}</p>

          <div className="weather-details">
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}


<div className="forecast">
  <h2>5-Day Forecast</h2>

  <div className="forecast-list">
    {dailyForecast.map((day, index) => {

    // Gets the first forecast entry for the day
    const dayWeather = day[0];

    // Finds the highest temperature for the day
    const highTemp = Math.max(
      ...day.map((item) => item.main.temp_max)
    );

    // Finds the lowest temperature for the day
    const lowTemp = Math.min(
      ...day.map((item) => item.main.temp_min)
  );

      // Formats the date
      const date = new Date(dayWeather.dt_txt);

      return (
        <div className="forecast-card" key={dayWeather.dt}>

      <h3>
        {date.toLocaleDateString("en-US", {
          weekday: "short",
        })}
      </h3>

      <p>
        {date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })}
      </p>

          <img
            src={`https://openweathermap.org/img/wn/${dayWeather.weather[0].icon}@2x.png`}
            alt={dayWeather.weather[0].description}
          />

        <p>
          High: {Math.round(highTemp)}°C
        </p>

        <p>
          Low: {Math.round(lowTemp)}°C
        </p>

        <p>{dayWeather.weather[0].description}</p>
        </div>
      );
    })}
  </div>
 </div>

</div>
  );
}

export default App;
