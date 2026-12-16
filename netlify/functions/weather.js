
exports.handler = async (event) => {
  // Get the city from the URL query string
  const city = event.queryStringParameters?.city;

  // Check that a city was provided
  if (!city) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Please enter a city." }),
    };
  }

  // Get the private API key from Netlify
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Weather API key is not configured." }),
    };
  }

  try {
    // Request weather data from OpenWeather
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    return {
      statusCode: response.status,
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Unable to fetch weather data." }),
    };
  }
};
