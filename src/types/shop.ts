export interface Product {
  id: number;
  name: string;
  description: string;
  priceCents: number;
  image?: string;
  category?: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface ShopState {
  products: Product[];
  cart: CartItem[];
  isLoading: boolean;
  error: string | null;
}

export interface ShopActions {
  fetchProducts: () => Promise<void>;
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export type ShopStore = ShopState & ShopActions;
