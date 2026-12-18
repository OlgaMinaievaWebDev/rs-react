import type { LoaderFunctionArgs } from 'react-router';
import { redirect } from 'react-router';
import { fetchCharacters } from '../api/characters';

export async function charactersLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const rawPage = url.searchParams.get('page');
  const parsedPage = Number(rawPage);

  const isValidPage =
    rawPage !== null && rawPage.trim() !== '' && Number.isInteger(parsedPage) && parsedPage >= 1;

  if (!isValidPage) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }

  const name = url.searchParams.get('name') ?? undefined;
  return await fetchCharacters({
    page: parsedPage,
    name,
    signal: request.signal,
  });
}
