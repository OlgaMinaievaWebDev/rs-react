import type { ShopState } from '../types/shop';

export const initialState: ShopState = {
  products: [],
  cart: [],
  status: 'idle',
  error: null,
};
