import SearchBar from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';

export function App() {
  const { search, weather, isLoading, error, handleSearch } = useWeather();

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />

      {isLoading && <output>Loading weather…</output>}
      {error && <p role="alert">{error}</p>}
      {search && weather && !isLoading && (
        <WeatherCard city={search.city} temperature={weather.temperature_2m} units={search.units} />
      )}
    </main>
  );
}
