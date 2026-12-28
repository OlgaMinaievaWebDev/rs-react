import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialState } from './initialState';
import { addToCart, clearCart, removeFromCart, updateQuantity } from '../utils/cart';
import type { ShopStore } from '../types/shop';
import { fetchProducts as fetchProductsAPI } from '../api/products';

export const useShopStore = create<ShopStore>()(
  persist(
    (set) => ({
      ...initialState,

      clearCart: () => set({ cart: clearCart() }),

      removeFromCart: (productId) =>
        set((state) => ({ cart: removeFromCart(state.cart, productId) })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: updateQuantity(state.cart, productId, quantity),
        })),

      addToCart: (productId) => set((state) => ({ cart: addToCart(state.cart, productId) })),

      fetchProducts: async () => {
        set({ status: 'loading', error: null });
        try {
          const data = await fetchProductsAPI();
          set({ products: data, status: 'success' });
        } catch (err) {
          set({
            error: err instanceof Error ? err.message : 'Unknown error',
            status: 'error',
          });
        }
      },
    }),
    {
      name: 'techstore-cart',
      partialize: (state) => ({
        cart: state.cart,
      }),
    },
  ),
);
