import type { CharactersResponse } from '../types/character';

type FetchCharactersProps = {
  page?: number;
  name?: string;
  signal?: AbortSignal;
};

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters({
  page = 1,
  name,
  signal,
}: FetchCharactersProps = {}): Promise<CharactersResponse> {
  const url = new URL(BASE_URL);
  url.searchParams.set('page', String(page));
  const trimmedName = name?.trim();
  if (trimmedName) {
    url.searchParams.set('name', trimmedName);
  }
  const response = await fetch(url.toString(), { signal });
  if (response.status === 404 && trimmedName) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }
  if (!response.ok) {
    throw new Error(`Failed to fetch characters (status ${response.status})`);
  }
  const data: CharactersResponse = await response.json();
  return data;
}
