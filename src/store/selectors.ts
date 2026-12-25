import type { ShopState } from '../types/shop';

export const selectCartCount = (state: ShopState) =>
  state.cart.reduce((total, item) => total + item.quantity, 0);
