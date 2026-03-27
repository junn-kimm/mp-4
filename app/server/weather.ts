export async function getWeather(city: string) {
  const API_KEY = process.env.WEATHER_API_KEY;
  if (!API_KEY) throw new Error('API key not found');

  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(
    city
  )}?unitGroup=metric&key=${API_KEY}&contentType=json`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Weather API error: ${res.status}`);
  }

  const json = await res.json();

  return {
    temp: json.currentConditions.temp,
    conditions: json.currentConditions.conditions,
  };
}