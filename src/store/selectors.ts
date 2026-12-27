import type { ShopState } from '../types/shop';

export const selectCartCount = (state: ShopState): number => {
  return state.cart.reduce((total, item) => total + item.quantity, 0);
};

export const selectCartTotal = (state: ShopState): number =>
  state.cart.reduce((total, item) => {
    const product = state.products.find((p) => p.id === item.productId);
    if (!product) return total;
    return total + product.priceCents * item.quantity;
  }, 0);
