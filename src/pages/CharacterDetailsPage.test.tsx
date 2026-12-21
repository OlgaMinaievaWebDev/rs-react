import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  createMemoryRouter,
  isRouteErrorResponse,
  RouterProvider,
  useRouteError,
} from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Character } from '../types/character';
import CharacterDetailsPage, { characterDetailsLoader } from './CharacterDetailsPage';

const mockCharacter: Character = {
  id: 17,
  name: 'Annie',
  status: 'Alive',
  species: 'Human',
  gender: 'Female',
  image: 'https://rickandmortyapi.com',
  url: 'https://rickandmortyapi.com',
};

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

function TestErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <p role="alert">Character not found</p>;
  }

  return <p role="alert">Something went wrong</p>;
}

function renderCharacterDetails(initialEntry: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/characters',
        element: <div>Characters List</div>,
      },
      {
        path: '/characters/:id',
        element: <CharacterDetailsPage />,
        loader: characterDetailsLoader,
        errorElement: <TestErrorBoundary />,
      },
    ],
    { initialEntries: [initialEntry] },
  );

  render(<RouterProvider router={router} />);
  return router;
}

describe('CharacterDetailsPage', () => {
  it('loads and displays character details', async () => {
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(mockCharacter), { status: 200 }));

    renderCharacterDetails('/characters/17');

    expect(await screen.findByRole('heading', { name: /annie/iu })).toBeInTheDocument();
    expect(screen.getByText(/alive/iu)).toBeInTheDocument();
    expect(screen.getByText(/human/iu)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/17',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('closes details while preserving query parameters', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(mockCharacter), { status: 200 }));

    const router = renderCharacterDetails('/characters/17?page=2&name=annie');

    const closeLink = await screen.findByRole('link', {
      name: /close character details/iu,
    });
    await user.click(closeLink);

    expect(await screen.findByText('Characters List')).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=2&name=annie');
  });
});

describe('CharacterDetailsPage errors', () => {
  it('handles an invalid character ID without calling fetch', async () => {
    renderCharacterDetails('/characters/abc');

    expect(await screen.findByRole('alert')).toHaveTextContent(/character not found/iu);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('handles an API 404 response', async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: 'Character not found' }), {
        status: 404,
      }),
    );

    renderCharacterDetails('/characters/999999');

    expect(await screen.findByRole('alert')).toHaveTextContent(/character not found/iu);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
