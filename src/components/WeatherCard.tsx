import type { UnitSystem } from './SearchBar';

export type WeatherCardProps = {
  city: string;
  temperature: number;
  units: UnitSystem;
};

export function WeatherCard(props: WeatherCardProps) {
  const symbol = props.units === 'metric' ? '°C' : '°F';
  return (
    <article>
      <h2>{props.city}</h2>
      <p>
        {props.temperature}
        {symbol}
      </p>
    </article>
  );
}
