export default function About() {
  return (
    <div>
      <h2>About This App</h2>
      <p>
        This is a simple weather app built with Next.js. It shows the current weather for New York City, including temperature and conditions.
      </p>
      <p>
        The weather data is fetched from the Visual Crossing Weather API using a server-side API key, so the key is never exposed to the client.
      </p>
    </div>
  );
}