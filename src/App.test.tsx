import { render, screen } from '@testing-library/react';
import { App } from './App';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SearchBar from './components/SearchBar';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });
});

describe('SearchBar', () => {
  it('calls onSearch with the entered city and default metric units', async () => {
    const user = userEvent.setup();
    const mockOnSearch = vi.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const cityInput = screen.getByRole('textbox', { name: /enter city/iu });
    const searchButton = screen.getByRole('button', { name: /search/iu });

    await user.type(cityInput, 'Toronto');
    await user.click(searchButton);

    expect(mockOnSearch).toHaveBeenCalledWith('Toronto', 'metric');
  });

  it('calls onSearch with the entered city and imperial units when selected', async () => {
    // Given
    const user = userEvent.setup();
    const mockOnSearch = vi.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    // When
    const cityInput = screen.getByRole('textbox', { name: /enter city/iu });
    const unitSelect = screen.getByRole('combobox', {
      name: /measurement system/iu,
    });
    const searchButton = screen.getByRole('button', { name: /search/iu });

    await user.type(cityInput, 'London');
    await user.selectOptions(unitSelect, 'imperial');
    await user.click(searchButton);

    // Then
    expect(mockOnSearch).toHaveBeenCalledWith('London', 'imperial');
  });
});
