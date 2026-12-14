import { useState, useEffect } from 'react';
import type { UnitSystem } from '../components/SearchBar';
import { getCoordinate, getWeather } from '../api/weather';
import type { WeatherResponse } from '../api/weather';

type SearchQuery = {
  city: string;
  units: UnitSystem;
};

export function useWeather() {
  const [search, setSearch] = useState<SearchQuery | null>(null);
  const [weather, setWeather] = useState<WeatherResponse['current'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  function handleSearch(city: string, units: UnitSystem) {
    setWeather(null);
    setSearch({ city, units });
  }

  useEffect(() => {
    if (!search) return;
    const { city, units } = search;
    let ignore = false;

    async function fetchWeatherData() {
      setIsLoading(true);
      setError('');

      try {
        const { latitude, longitude } = await getCoordinate(city);
        if (ignore) return;

        const weatherData = await getWeather({ latitude, longitude, units });

        if (!ignore) setWeather(weatherData);
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
          setWeather(null);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    void fetchWeatherData();

    return () => {
      ignore = true;
    };
  }, [search]);

  return { search, weather, isLoading, error, handleSearch };
}
