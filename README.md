# 🌤️ Weather App

A simple and responsive Weather App built using React and JavaScript. Search for any city and get real-time weather information using the OpenWeather API.

## ✨ Features

- Search weather by city name
- Display current temperature in Celsius
- Show weather conditions with icons
- Display humidity
- Display wind speed
- Loading state while fetching weather data
- Error handling for invalid city names
- API key managed using environment variables

## 🛠️ Technologies Used

- React
- JavaScript
- HTML
- CSS
- OpenWeather API
- Vite

## 📸 Application Preview

The application displays current weather information based on the city entered by the user.

## ⚙️ Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/pujajathar/weather-app
   ```

2. Navigate to the project folder:

   ```bash
   cd weather-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your OpenWeather API key:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.

## 🔑 API Configuration

This project uses the [OpenWeather API](https://openweathermap.org/api) to retrieve current weather information.

You need an API key to use the weather search functionality.

**Note:** Never commit your `.env` file or expose your actual API key in your GitHub repository.

## 🚀 Future Improvements

- Add a 5-day weather forecast
- Display daily weather icons and temperatures
- Improve responsive design
- Add additional weather details

## 👩‍💻 Author - Puja J.

Created as a hands-on React project to practice API integration, React state management, and asynchronous JavaScript.
