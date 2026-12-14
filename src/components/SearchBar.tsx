import { useState } from 'react';

export type UnitSystem = 'metric' | 'imperial';

type SearchBarProps = {
  onSearch: (city: string, units: UnitSystem) => void;
};

function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<UnitSystem>('metric');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim(), units);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="city">Enter City</label>
        <input id="city" value={city} onChange={(e) => setCity(e.target.value)} />
      </div>

      <div>
        <label htmlFor="unit-select">Measurement System: </label>
        <select
          id="unit-select"
          value={units}
          onChange={(e) => {
            const value = e.target.value;
            if (value === 'metric' || value === 'imperial') {
              setUnits(value);
            }
          }}
        >
          <option value="metric">Metric (°C)</option>
          <option value="imperial">Imperial (°F)</option>
        </select>

        <p>Selected unit: {units === 'metric' ? '°C' : '°F'}</p>
      </div>

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
