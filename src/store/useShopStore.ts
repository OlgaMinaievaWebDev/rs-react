import { create } from 'zustand';
import type { ShopStore } from '../types/shop';

const sanitizeQuantity = (quantity: number): number => {
  if (!Number.isFinite(quantity)) return 1;
  return Math.max(1, Math.floor(quantity));
};

export const useShopStore = create<ShopStore>()((set) => ({
  products: [],
  cart: [],
  isLoading: false,
  error: null,

  clearCart: () => set({ cart: [] }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.productId !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.productId === productId
          ? { ...item, quantity: sanitizeQuantity(quantity) }
          : item,
      ),
    })),
  
  addToCart: (productId) => set((state) => ({
    cart: state.cart.map((item) =>
      item.productId === productId
    ? {} : item)
   }));
}));
