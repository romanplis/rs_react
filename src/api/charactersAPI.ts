const API_URL = 'https://rickandmortyapi.com/api/character';

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
  episode: string[];
}

export interface CharactersPageData {
  info: { count: number; pages: number };
  results: Character[];
}

export async function fetchCharacters(
  page: number,
  search: string,
  signal: AbortSignal,
): Promise<CharactersPageData> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) {
    params.set('name', search);
  }

  const response = await fetch(`${API_URL}?${params.toString()}`, { signal });
  if (response.status === 404) {
    return { info: { count: 0, pages: 0 }, results: [] };
  }
  if (!response.ok) {
    throw new Error(`Failed to load characters (${response.status})`);
  }
  return (await response.json()) as CharactersPageData;
}

export async function fetchCharacter(id: string, signal: AbortSignal): Promise<Character> {
  if (!/^\d+$/u.test(id)) {
    throw new Error('Character not found');
  }

  const response = await fetch(`${API_URL}/${id}`, { signal });
  if (response.status === 404) {
    throw new Error('Character not found');
  }
  if (!response.ok) {
    throw new Error(`Failed to load the character (${response.status})`);
  }
  return (await response.json()) as Character;
}
