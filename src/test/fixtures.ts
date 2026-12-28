import { useCartStore } from '../store/cartStore';
import { initialProductsState, useProductsStore } from '../store/productsStore';
import type { Product } from '../types';

export const backpack: Product = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  image: 'https://example.com/backpack.png',
  category: "men's clothing",
};

export const tShirt: Product = {
  id: 2,
  title: 'T-Shirt',
  price: 22.3,
  image: 'https://example.com/t-shirt.png',
  category: "men's clothing",
};

export const ring: Product = {
  id: 3,
  title: 'Silver Ring',
  price: 9.99,
  image: 'https://example.com/ring.png',
  category: 'jewelery',
};

export const products: Product[] = [backpack, tShirt, ring];

export function resetStores(): void {
  localStorage.clear();
  useCartStore.setState({ items: {} });
  useProductsStore.setState(initialProductsState);
}
