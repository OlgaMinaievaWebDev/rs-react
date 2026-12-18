import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './routes/router';

test('navigates to the About page when clicking the About link', async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter(routes, { initialEntries: ['/'] });

  render(<RouterProvider router={router} />);

  const aboutLink = await screen.findByRole('link', { name: /about/iu });
  await user.click(aboutLink);

  expect(aboutLink).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
});

test('renders the 404 page for an unknown route and navigates back to the catalog', async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter(routes, {
    initialEntries: ['/unknown-page'],
  });
  render(<RouterProvider router={router} />);
  expect(screen.getByRole('navigation', { name: /main navigation/iu })).toBeVisible();
  expect(screen.getByRole('heading', { name: /lost in the multiverse/iu })).toBeInTheDocument();

  const returnLink = screen.getByRole('link', {
    name: /return to character catalog/iu,
  });
  await user.click(returnLink);

  expect(router.state.location.pathname).toBe('/characters');
  expect(router.state.location.search).toBe('?page=1');
  expect(await screen.findByRole('heading', { name: /characters/iu })).toBeInTheDocument();
});
