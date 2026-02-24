
const apiKey = import.meta.env.VITE_WEATHER_API;

export const getWeather = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("City not found");
  }

  return response.json();
};

export const getForecast = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=imperial&appid=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("City not found");
  }

  return response.json();
};

export const getWeatherByZip = async (zip) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?zip=${zip},US&units=imperial&appid=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("Invalid ZIP code");
  }

  return response.json();
};

export const getForecastByZip = async (zip) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?zip=${zip},US&units=imperial&appid=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("Invalid ZIP code");
  }

  return response.json();
};

