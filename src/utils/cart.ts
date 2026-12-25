import type { CartItem } from '../types/shop';

export const sanitizeQuantity = (quantity: number): number => {
  if (!Number.isFinite(quantity)) return 1;
  return Math.max(1, Math.floor(quantity));
};

export const clearCart = (): CartItem[] => [];

export const removeFromCart = (cart: CartItem[], productId: number): CartItem[] =>
  cart.filter((item) => item.productId !== productId);

export const updateQuantity = (cart: CartItem[], productId: number, quantity: number): CartItem[] =>
  cart.map((item) =>
    item.productId === productId ? { ...item, quantity: sanitizeQuantity(quantity) } : item,
  );

export const addToCart = (cart: CartItem[], productId: number): CartItem[] => {
  const existingItem = cart.find((item) => item.productId === productId);
  if (existingItem) {
    return cart.map((item) => {
      return item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item;
    });
  }
  return [...cart, { productId, quantity: 1 }];
};
