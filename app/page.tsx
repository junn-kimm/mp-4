import { getWeather } from './server/weather';

export default async function Home() {
  const city = 'New York';
  let data;
  try {
    data = await getWeather(city);
  } catch (err) {
    console.error(err);
    return <p>Error fetching weather data. Please try again later.</p>;
  }

  return (
    <div>
      <h2>Weather for {city}</h2>
      <p>Temperature: {data.temp}°C</p>
      <p>Conditions: {data.conditions}</p>
    </div>
  );
}