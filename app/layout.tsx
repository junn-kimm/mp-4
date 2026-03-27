import './globals.css';
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'MP4 Weather App',
  description: 'Minimal Weather App using server-side API key',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header style={{ padding: '1rem', textAlign: 'center', background: '#eee' }}>
          <h1>Weather App</h1>
          <nav>
            <a href="/" style={{ marginRight: '1rem' }}>Home</a>
            <a href="/about">About</a>
          </nav>
        </header>
        <main style={{ padding: '2rem' }}>{children}</main>
      </body>
    </html>
  );
}