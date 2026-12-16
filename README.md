# 🌤️ Weather App

A responsive weather application built using React, JavaScript, and CSS. Users can search for any city to view current weather conditions and a 5-day weather forecast using the OpenWeather API.

## 🌐 Live Demo 
  [View Weather App](https://5dayweather.netlify.app/)

## ✨ Features

- Search weather by city name.
- Search using the Search button or Enter key.
- Display current temperature in Celsius.
- Show weather conditions with dynamic weather icons.
- Display humidity and wind speed.
- Fetch real-time weather information from OpenWeather API.
- Display a 5-day weather forecast.
- Show weekday and calendar date for each forecast card.
- Display daily high and low temperatures.
- Loading indicator while fetching weather data.
- Error handling for invalid city names and API errors.
- Responsive design for desktop, tablet, and mobile devices.

## 🛠️ Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- OpenWeather API
- React Hooks (`useState`)
- Fetch API
- Async/Await

## 📸 Application Preview

![Weather App Preview](public/images/weather-app-preview.png)

The application allows users to search for a city and view its current weather and upcoming 5-day forecast.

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

4. Create a `.env` file in the project root:

   ```env
   OPENWEATHER_API_KEY=your_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.


## 🔑 API Configuration

This project uses the [OpenWeather API](https://openweathermap.org/api) to retrieve current weather and 5-day forecast information.

An API key from OpenWeather is required to use the application.

### Environment Variables

The application uses Netlify Serverless Functions to securely handle OpenWeather API requests.

**For local development:**

Create a `.env` file in the project root:

```env
OPENWEATHER_API_KEY=your_openweather_api_key
```

**For production:**

Configure `OPENWEATHER_API_KEY` in your Netlify site's Environment Variables.

The API key is accessed through the Netlify Function and is not included in the React frontend.

**Important:** Never commit your `.env` file or expose your API key on GitHub.


## 📚 What I Learned

- Managing component state using React `useState`.
- Fetching data from external APIs using `fetch()`.
- Working with asynchronous JavaScript using `async/await`.
- Handling API errors using `try/catch`.
- Managing loading and error states.
- Using environment variables in Vite.
- Processing and grouping forecast data by date.
- Rendering dynamic components using `.map()`.
- Creating responsive layouts using CSS media queries.

## 🚀 Future Improvements

- Add location-based weather search.
- Add Celsius and Fahrenheit conversion.
- Improve weather animations and UI.
- Add additional weather details.

## 👩‍💻 Author - Puja J.

Created as a hands-on React project to practice API integration, state management, asynchronous JavaScript, and responsive web design.
