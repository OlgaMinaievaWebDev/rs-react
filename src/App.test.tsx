import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './routes/router';

test('navigates to the About page when clicking the About link', async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter(routes, { initialEntries: ['/'] });

  render(<RouterProvider router={router} />);

  const aboutLink = screen.getByRole('link', { name: /about/iu });
  await user.click(aboutLink);

  expect(aboutLink).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
});
