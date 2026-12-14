import { useState, type FormEvent } from 'react';
import type { Units } from '../../types/types';

interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
  disabled?: boolean;
}

const UNIT_OPTIONS: { value: Units; label: string }[] = [
  { value: 'metric', label: 'Metric °C' },
  { value: 'imperial', label: 'Imperial °F' },
];

export function SearchBar({ onSearch, disabled = false }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = city.trim();
    if (trimmed) onSearch(trimmed, units);
  };

  return (
    <search>
      <form className="search-bar" onSubmit={handleSubmit}>
        <input
          className="search-bar__input"
          type="text"
          aria-label="City name"
          placeholder="Enter city name..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
        <fieldset className="search-bar__units">
          <legend className="visually-hidden">Units</legend>
          {UNIT_OPTIONS.map((option) => (
            <label key={option.value} className="search-bar__unit">
              <input
                type="radio"
                name="units"
                value={option.value}
                checked={units === option.value}
                onChange={() => setUnits(option.value)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>
        <button className="search-bar__submit" type="submit" disabled={disabled || !city.trim()}>
          Search
        </button>
      </form>
    </search>
  );
}
