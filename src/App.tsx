import { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar/SearchBar';
import { CurrentWeather } from './components/CurrentWeather/CurrentWeather';
import { fetchWeather, findCity, WeatherApiError } from './api/weather';
import type { SearchQuery, SearchResult, Units } from './types/types';
import './App.css';

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

async function searchWeather(query: SearchQuery, signal: AbortSignal): Promise<SearchResult> {
  const location = await findCity(query.city, signal);
  const weather = await fetchWeather(location.latitude, location.longitude, query.units, signal);
  return { location, units: query.units, weather };
}

export function App() {
  const [query, setQuery] = useState<SearchQuery | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        setResult(await searchWeather(query, controller.signal));
        setIsLoading(false);
      } catch (caught) {
        if (isAbortError(caught)) return;
        setResult(null);
        setError(caught instanceof WeatherApiError ? caught.message : 'Something went wrong.');
        setIsLoading(false);
      }
    };

    void load();

    return () => controller.abort();
  }, [query]);

  const handleSearch = (city: string, units: Units) => {
    setQuery({ city, units });
  };

  return (
    <main className="app">
      <h1 className="app__title">Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} disabled={isLoading} />
      {isLoading && <output className="status">Loading…</output>}
      {error && (
        <p className="status status--error" role="alert">
          {error}
        </p>
      )}
      {result && !isLoading && <CurrentWeather result={result} />}
    </main>
  );
}
