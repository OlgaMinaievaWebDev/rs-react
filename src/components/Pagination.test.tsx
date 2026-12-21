import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import Pagination from './Pagination';

test('updates page parameter on Next click while preserving existing search params', async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter(
    [
      {
        path: '/characters',
        element: (
          <Pagination
            info={{
              count: 107,
              pages: 6,
              next: 'https://rickandmortyapi.com',
              prev: 'https://rickandmortyapi.com',
            }}
          />
        ),
      },
    ],
    { initialEntries: ['/characters?page=2&name=rick'] },
  );

  render(<RouterProvider router={router} />);

  await user.click(screen.getByRole('button', { name: /next/iu }));

  expect(router.state.location.search).toBe('?page=3&name=rick');
});

test('hides pagination when there is only one page', () => {
  const router = createMemoryRouter(
    [
      {
        path: '/characters',
        element: (
          <Pagination
            info={{
              count: 12,
              pages: 1,
              next: null,
              prev: null,
            }}
          />
        ),
      },
    ],
    { initialEntries: ['/characters?page=1'] },
  );

  render(<RouterProvider router={router} />);

  expect(screen.queryByRole('navigation', { name: /pagination/iu })).not.toBeInTheDocument();
});

test('updates page parameter on Prev click while preserving existing search params', async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter(
    [
      {
        path: '/characters',
        element: (
          <Pagination
            info={{
              count: 107,
              pages: 6,
              next: 'https://rickandmortyapi.com',
              prev: 'https://rickandmortyapi.com',
            }}
          />
        ),
      },
    ],
    { initialEntries: ['/characters?page=3&name=rick'] },
  );

  render(<RouterProvider router={router} />);

  await user.click(screen.getByRole('button', { name: /prev/iu }));

  expect(router.state.location.pathname).toBe('/characters');
  expect(router.state.location.search).toBe('?page=2&name=rick');
});
