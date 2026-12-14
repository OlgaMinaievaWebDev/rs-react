import { useState } from 'react';
import SearchBar, { type UnitSystem } from './components/SearchBar';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

type SearchQuery = {
  city: string;
  units: UnitSystem;
};

export function App() {
  const [search, setSearch] = useState<SearchQuery | null>(null);

  function handleSearch(city: string, units: UnitSystem) {
    setSearch({ city, units });
  }

  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <SearchBar onSearch={handleSearch} />

      {search && (
        <p>
          Searching for {search.city} in {search.units} units
        </p>
      )}
    </main>
  );
}
