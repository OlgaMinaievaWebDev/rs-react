import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { App } from './App';
import { fetchProducts } from './api/products';
import { useShopStore } from './store/useShopStore';
import { ThemeProvider } from './context/theme/ThemeProvider';

vi.mock('./api/products', () => ({
  fetchProducts: vi.fn(),
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    useShopStore.setState({
      products: [],
      cart: [],
      status: 'idle',
      error: null,
    });
  });

  it('renders the product catalogue', async () => {
    vi.mocked(fetchProducts).mockResolvedValue([
      {
        id: 1,
        name: 'Mechanical Keyboard',
        description: 'A compact mechanical keyboard.',
        priceCents: 14999,
        category: 'Input',
      },
    ]);

    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );

    expect(
      await screen.findByRole('heading', {
        name: /explore our products/iu,
        level: 1,
      }),
    ).toBeInTheDocument();
  });
});
