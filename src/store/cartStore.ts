import { create } from 'zustand';
import type { CartItem, Product } from '../types';

export type CartItems = Record<number, CartItem>;

export interface CartState {
  items: CartItems;
  addItem: (product: Product) => void;

  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
}

function withoutItem(items: CartItems, productId: number): CartItems {
  if (!items[productId]) {
    return items;
  }
  return Object.fromEntries(Object.entries(items).filter(([key]) => Number(key) !== productId));
}

function updateQuantity(items: CartItems, productId: number, quantity: number): CartItems {
  const item = items[productId];
  if (!item || !Number.isFinite(quantity)) {
    return items;
  }

  const rounded = Math.floor(quantity);
  if (rounded <= 0) {
    return withoutItem(items, productId);
  }
  return { ...items, [productId]: { ...item, quantity: rounded } };
}

export const useCartStore = create<CartState>()((set) => ({
  items: {},
  addItem: (product) =>
    set((state) => {
      const item = state.items[product.id];
      const current = item ? item.quantity : 0;

      return {
        items: {
          ...state.items,
          [product.id]: { product, quantity: current + 1 },
        },
      };
    }),
  removeItem: (productId) => set((state) => ({ items: withoutItem(state.items, productId) })),
  setQuantity: (productId, quantity) =>
    set((state) => ({
      items: updateQuantity(state.items, productId, quantity),
    })),

  increment: (productId) =>
    set((state) => {
      const item = state.items[productId];
      if (!item) return state;
      return {
        items: updateQuantity(state.items, productId, item.quantity + 1),
      };
    }),

  decrement: (productId) =>
    set((state) => {
      const item = state.items[productId];
      if (!item) return state;
      return {
        items: updateQuantity(state.items, productId, item.quantity - 1),
      };
    }),
}));
