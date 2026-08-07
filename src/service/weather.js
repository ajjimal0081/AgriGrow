const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const CITY = "Trichy";

export async function getCurrentWeather() {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`
  );

  if (!res.ok) {
    throw new Error("Current weather fetch failed");
  }

  return await res.json();
}

export async function getForecast() {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${CITY}&appid=${API_KEY}&units=metric`
  );

  if (!res.ok) {
    throw new Error("Forecast fetch failed");
  }

  return await res.json();
}