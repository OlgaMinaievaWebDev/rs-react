import { Link, useLoaderData, useLocation } from 'react-router';
import type { LoaderFunctionArgs } from 'react-router';
import { fetchCharacterById } from '../api/characters';
import type { Character } from '../types/character';

export async function characterDetailsLoader({
  request,
  params,
}: LoaderFunctionArgs): Promise<Character> {
  const { id } = params;

  if (!id || !/^[1-9]\d*$/u.test(id)) {
    throw new Response('Character not found', { status: 404 });
  }

  const character = await fetchCharacterById(id, request.signal);
  return character;
}

function CharacterDetailsPage() {
  const character = useLoaderData<typeof characterDetailsLoader>();
  const { search } = useLocation();

  return (
    <div>
      <h2>{character.name}</h2>
      <p>
        {character.status} — {character.species}
      </p>
      <Link to={{ pathname: '/characters', search }} aria-label="Close character details">
        ×
      </Link>
    </div>
  );
}

export default CharacterDetailsPage;
