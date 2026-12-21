import type { Character } from '../types/character';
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

export async function fetchCharacterById(id: string, signal?: AbortSignal): Promise<Character> {
  const response = await fetch(`${BASE_URL}/${id}`, { signal });

  if (response.status === 404) {
    throw new Response('Character not found', { status: 404 });
  }

  if (!response.ok) {
    throw new Response('Failed to fetch character details', {
      status: response.status,
    });
  }

  const data: Character = await response.json();
  return data;
}
