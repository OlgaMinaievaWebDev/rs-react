import type { UnitSystem } from '../components/SearchBar';

type GetWeatherParams = {
  latitude: number;
  longitude: number;
  units: UnitSystem;
};

export type Geolocation = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
};

export type GeocodingResponse = {
  results?: Geolocation[];
};

export type WeatherResponse = {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
};

export async function getCoordinate(city: string) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
  );
  if (response.ok) {
    const data: GeocodingResponse = await response.json();
    if (!data.results?.length) {
      throw new Error('City not found');
    }
    return data.results[0];
  }
  throw new Error('Failed API request.');
}

export async function getWeather({ latitude, longitude, units }: GetWeatherParams) {
  const temperatureUnit = units === 'imperial' ? 'fahrenheit' : 'celsius';

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${temperatureUnit}`,
  );

  if (!response.ok) {
    throw new Error(`Weather request failed with status ${response.status}`);
  }
  const data: WeatherResponse = await response.json();
  return data.current;
}
