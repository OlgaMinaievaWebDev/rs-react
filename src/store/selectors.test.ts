import { describe, expect, it } from 'vitest';
import { selectCartCount, selectCartTotal } from './selectors';
import { initialState } from './initialState';
import type { ShopState } from '../types/shop';

const state: ShopState = {
  ...initialState,
  products: [
    {
      id: 1,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      priceCents: 14999,
    },
    {
      id: 2,
      name: 'Mouse',
      description: 'Wireless mouse',
      priceCents: 8999,
    },
  ],
  cart: [
    { productId: 1, quantity: 2 },
    { productId: 2, quantity: 3 },
  ],
};

describe('selectCartCount', () => {
  it('returns zero for an empty cart', () => {
    expect(selectCartCount(initialState)).toBe(0);
  });

  it('returns the quantity of a single product', () => {
    expect(
      selectCartCount({
        ...state,
        cart: [{ productId: 1, quantity: 3 }],
      }),
    ).toBe(3);
  });

  it('returns the total quantity of all products', () => {
    expect(selectCartCount(state)).toBe(5);
  });

  it('counts products missing from the catalogue', () => {
    expect(
      selectCartCount({
        ...state,
        products: [],
      }),
    ).toBe(5);
  });
});

describe('selectCartTotal', () => {
  it('returns zero for an empty cart', () => {
    expect(selectCartTotal(initialState)).toBe(0);
  });

  it('calculates the total for a single product', () => {
    expect(
      selectCartTotal({
        ...state,
        cart: [{ productId: 1, quantity: 2 }],
      }),
    ).toBe(29998);
  });

  it('calculates the total for multiple products', () => {
    expect(selectCartTotal(state)).toBe(56995);
  });

  it('ignores products missing from the catalogue', () => {
    expect(
      selectCartTotal({
        ...state,
        cart: [
          { productId: 1, quantity: 2 },
          { productId: 99, quantity: 3 },
        ],
      }),
    ).toBe(29998);
  });

  it('returns zero when no products are available', () => {
    expect(
      selectCartTotal({
        ...state,
        products: [],
      }),
    ).toBe(0);
  });
});
