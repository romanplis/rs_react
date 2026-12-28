import { create } from 'zustand';
import type { CartItem, Product } from '../types';
import { createJSONStorage, persist } from 'zustand/middleware';

export const CART_STORAGE_KEY = 'mini-shop-cart';
export type CartItems = Record<number, CartItem>;

export interface CartState {
  items: CartItems;
  addItem: (product: Product) => void;

  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
  syncProducts: (products: Product[]) => void;
  clear: () => void;
}

function withoutItem(items: CartItems, productId: number): CartItems {
  if (!items[productId]) {
    return items;
  }
  return Object.fromEntries(Object.entries(items).filter(([key]) => Number(key) !== productId));
}

function isSameProduct(a: Product, b: Product): boolean {
  return (
    a.id === b.id &&
    a.title === b.title &&
    a.price === b.price &&
    a.image === b.image &&
    a.category === b.category
  );
}

function refreshProducts(items: CartItems, products: Product[]): CartItems {
  const changed: CartItems = {};
  for (const product of products) {
    const item = items[product.id];
    if (item && !isSameProduct(item.product, product)) {
      changed[product.id] = { ...item, product };
    }
  }
  return Object.keys(changed).length === 0 ? items : { ...items, ...changed };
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

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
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

      clear: () => set({ items: {} }),

      syncProducts: (products) =>
        set((state) => {
          const items = refreshProducts(state.items, products);
          return items === state.items ? state : { items };
        }),
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      version: 1,
    },
  ),
);
