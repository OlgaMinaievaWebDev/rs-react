import type { Product } from '../types/shop';

function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false;

  return (
    'id' in value &&
    typeof value.id === 'number' &&
    Number.isFinite(value.id) &&
    'name' in value &&
    typeof value.name === 'string' &&
    'description' in value &&
    typeof value.description === 'string' &&
    'priceCents' in value &&
    typeof value.priceCents === 'number' &&
    Number.isFinite(value.priceCents) &&
    (!('image' in value) || value.image === undefined || typeof value.image === 'string') &&
    (!('category' in value) || value.category === undefined || typeof value.category === 'string')
  );
}

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch('/products.json');
  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every((item) => isProduct(item))) {
    throw new Error(`Invalid products data format`);
  }
  return data;
};
