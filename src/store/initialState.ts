import type { ShopState } from '../types/shop';

export const initialState: ShopState = {
  products: [],
  cart: [],
  isLoading: false,
  error: null,
};
