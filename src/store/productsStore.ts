import { create } from 'zustand';
import type { Product } from '../types';
import { fetchProducts } from '../api/products';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

export interface ProductsState {
  items: Product[];
  status: LoadStatus;
  error: string | null;
  load: () => Promise<void>;
}

export const initialProductsState = {
  items: [],
  status: 'idle',
  error: null,
} satisfies Omit<ProductsState, 'load'>;

export const useProductsStore = create<ProductsState>()((set, get) => ({
  ...initialProductsState,
  load: async () => {
    const { status } = get();
    if (status === 'loading' || status === 'success') {
      return;
    }

    set({ status: 'loading', error: null });

    try {
      const items = await fetchProducts();
      set({ items, status: 'success' });
    } catch (error) {
      set({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  },
}));
