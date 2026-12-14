import { formatTemp } from '../../api/weather';
import { describeWeather } from '../../api/weatherCodes';
import type { SearchResult } from '../../types/types';

interface WeatherCardProps {
  result: SearchResult;
}

export function CurrentWeather({ result }: WeatherCardProps) {
  const { location, units, weather } = result;
  return (
    <article className="panel weather-card">
      <h2 className="weather-card__city">{location.name}</h2>
      <p className="weather-card__temp">{formatTemp(weather.tempC, units)}</p>
      <p className="weather-card__desc">{describeWeather(weather.code)}</p>
    </article>
  );
}
