import type { GeoLocation, Units, Weather } from '../types/types';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

interface GeoResponse {
  results?: {
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
  }[];
}

interface ForecastResponse {
  current: { temperature_2m: number; weather_code: number };
}

export class WeatherApiError extends Error {}

const fahrenheitToCelsius = (f: number): number => ((f - 32) * 5) / 9;
const celsiusToFahrenheit = (c: number): number => (c * 9) / 5 + 32;

export function formatTemp(tempC: number, units: Units): string {
  const value = units === 'metric' ? tempC : celsiusToFahrenheit(tempC);
  const rounded = Math.round(value);
  const sign = rounded > 0 ? '+' : '';
  return `${sign}${rounded}°${units === 'metric' ? 'C' : 'F'}`;
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new WeatherApiError('Network error. Check your connection and try again.');
  }
  if (!response.ok) {
    throw new WeatherApiError(`Weather service is unavailable (HTTP ${response.status}).`);
  }
  return (await response.json()) as T;
}

export async function findCity(city: string, signal?: AbortSignal): Promise<GeoLocation> {
  const params = new URLSearchParams({
    name: city.trim(),
    count: '1',
    language: 'en',
  });
  const data = await getJson<GeoResponse>(`${GEO_URL}?${params}`, signal);
  const first = data.results?.[0];
  if (!first) throw new WeatherApiError(`City "${city.trim()}" was not found.`);
  return {
    name: first.name,
    country: first.country,
    latitude: first.latitude,
    longitude: first.longitude,
  };
}

/** Fetches in the requested units, then normalises to °C for the stored `tempC`. */
export async function fetchWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
  });
  const data = await getJson<ForecastResponse>(`${FORECAST_URL}?${params}`, signal);
  const raw = data.current.temperature_2m;
  return {
    tempC: units === 'metric' ? raw : fahrenheitToCelsius(raw),
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
