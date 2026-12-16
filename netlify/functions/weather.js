
export const handler = async(event) => {
  // Get city and request type from URL
  const city = event.queryStringParameters?.city;
  const type = event.queryStringParameters?.type || "weather";

  // Validate city
  if (!city) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Please enter a city." }),
    };
  }

  // Validate request type
  if (!["weather", "forecast"].includes(type)) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Invalid weather request." }),
    };
  }

  // Get private API key
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Weather API key is not configured." }),
    };
  }

  try {
    // Choose the OpenWeather endpoint
    const endpoint =
      type === "forecast" ? "forecast" : "weather";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/${endpoint}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    return {
      statusCode: response.status,
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Unable to fetch weather data.",
      }),
    };
  }
}
