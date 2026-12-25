import { create } from 'zustand';
import type { Product, ShopStore } from '../types/shop';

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
        item.productId === productId ? { ...item, quantity: sanitizeQuantity(quantity) } : item,
      ),
    })),

  addToCart: (productId) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.productId === productId);

      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }

      return {
        cart: [...state.cart, { productId, quantity: 1 }],
      };
    }),

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/products.json');
      if (!response.ok) {
        throw new Error(`Failed to fetch products (${response.status})`);
      }
      const data: Product[] = await response.json();
      set({ products: data, isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Unknown error',
        isLoading: false,
      });
    }
  },
}));
