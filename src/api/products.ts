import type { Product } from '../types';

export const PRODUCTS_URL = 'https://fakestoreapi.com/products';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isProduct(value: unknown): value is Product {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.title === 'string' &&
    typeof value.price === 'number' &&
    typeof value.image === 'string' &&
    typeof value.category === 'string'
  );
}

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error(`Failed to load products (HTTP ${response.status})`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new TypeError('Unexpected response format');
  }

  return data
    .filter((item) => isProduct(item))
    .map(({ id, title, price, image, category }) => ({
      id,
      title,
      price,
      image,
      category,
    }));
}
