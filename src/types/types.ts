export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface SearchQuery {
  city: string;
  units: Units;
}

export interface Weather {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface GeoLocation {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
}

export interface SearchResult {
  location: GeoLocation;
  units: Units;
  weather: Weather;
}
