import { describe, expect, it } from 'vitest';
import { sanitizeQuantity, addToCart, removeFromCart, updateQuantity, clearCart } from './cart';

describe('sanitizeQuantity', () => {
  it.each([
    [5, 5],
    [1, 1],
    [0, 1],
    [-5, 1],
    [2.9, 2],
    [NaN, 1],
    [Infinity, 1],
    [-Infinity, 1],
  ])('converts %s to %s', (quantity, expected) => {
    expect(sanitizeQuantity(quantity)).toBe(expected);
  });
});

describe('addToCart', () => {
  it('adds a product to an empty cart', () => {
    const result = addToCart([], 1);

    expect(result).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('increases the quantity of an existing product', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = addToCart(cart, 1);

    expect(result).toEqual([{ productId: 1, quantity: 3 }]);
  });

  it('adds a different product without changing existing items', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = addToCart(cart, 2);

    expect(result).toEqual([
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
    ]);
  });

  it('does not mutate the original cart', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = addToCart(cart, 1);

    expect(cart).toEqual([{ productId: 1, quantity: 2 }]);
    expect(result).not.toBe(cart);
  });

  it('increases only the quantity of the selected product', () => {
    const cart = [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 3 },
    ];

    const result = addToCart(cart, 1);

    expect(result).toEqual([
      { productId: 1, quantity: 3 },
      { productId: 2, quantity: 3 },
    ]);
  });
});

describe('removeFromCart', () => {
  it('removes an existing product', () => {
    const cart = [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 3 },
    ];

    const result = removeFromCart(cart, 1);

    expect(result).toEqual([{ productId: 2, quantity: 3 }]);
  });

  it('keeps the cart unchanged when the product does not exist', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = removeFromCart(cart, 99);

    expect(result).toEqual(cart);
  });

  it('returns an empty array when the cart is empty', () => {
    expect(removeFromCart([], 1)).toEqual([]);
  });

  it('does not mutate the original cart', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = removeFromCart(cart, 1);

    expect(cart).toEqual([{ productId: 1, quantity: 2 }]);
    expect(result).not.toBe(cart);
  });
});

describe('updateQuantity', () => {
  it('updates the quantity of the selected product', () => {
    const cart = [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 3 },
    ];

    const result = updateQuantity(cart, 1, 5);

    expect(result).toEqual([
      { productId: 1, quantity: 5 },
      { productId: 2, quantity: 3 },
    ]);
  });

  it('sanitizes an invalid quantity', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = updateQuantity(cart, 1, -5);

    expect(result).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('keeps the cart unchanged when the product does not exist', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    expect(updateQuantity(cart, 99, 5)).toEqual(cart);
  });

  it('returns an empty array when the cart is empty', () => {
    expect(updateQuantity([], 1, 5)).toEqual([]);
  });

  it('does not mutate the original cart', () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = updateQuantity(cart, 1, 5);

    expect(cart).toEqual([{ productId: 1, quantity: 2 }]);
    expect(result).not.toBe(cart);
  });
});

describe('clearCart', () => {
  it('returns an empty cart', () => {
    expect(clearCart()).toEqual([]);
  });
});
