import type { CartState } from './cartStore';

export const selectCount = (state: CartState): number =>
  Object.values(state.items).reduce((sum, item) => sum + item.quantity, 0);

export const selectTotal = (state: CartState): number =>
  Math.round(
    Object.values(state.items).reduce((sum, item) => sum + item.product.price * item.quantity, 0) *
      100,
  ) / 100;

export const selectItemQuantity =
  (productId: number) =>
  (state: CartState): number =>
    state.items[productId]?.quantity ?? 0;

export const selectItemIds = (state: CartState): number[] => Object.keys(state.items).map(Number);
