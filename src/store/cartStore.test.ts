import type { Product } from '../types';
import { useCartStore } from './cartStore';

const backpack: Product = {
  id: 1,
  title: 'Backpack',
  price: 100,
  image: 'backpack.jpg',
  category: 'bags',
};

const tShirt: Product = {
  id: 2,
  title: 'T-shirt',
  price: 20,
  image: 't-shirt.jpg',
  category: 'clothes',
};

const cart = () => useCartStore.getState();

beforeEach(() => {
  useCartStore.setState({ items: {} });
});

describe('addItem', () => {
  it('adds a new product with quantity 1', () => {
    cart().addItem(backpack);

    expect(cart().items).toEqual({
      1: { product: backpack, quantity: 1 },
    });
  });

  it('increases the quantity when the same product is added again', () => {
    cart().addItem(backpack);
    cart().addItem(backpack);

    expect(cart().items).toEqual({
      1: { product: backpack, quantity: 2 },
    });
  });

  it('keeps other products', () => {
    cart().addItem(backpack);
    cart().addItem(tShirt);

    expect(cart().items).toEqual({
      1: { product: backpack, quantity: 1 },
      2: { product: tShirt, quantity: 1 },
    });
  });
});

describe('removeItem', () => {
  it('removes only the given product', () => {
    cart().addItem(backpack);
    cart().addItem(tShirt);

    cart().removeItem(backpack.id);

    expect(cart().items).toEqual({ 2: { product: tShirt, quantity: 1 } });
  });
});

describe('setQuantity', () => {
  beforeEach(() => {
    cart().addItem(backpack);
    cart().addItem(tShirt);
  });

  it('sets the exact quantity and keeps other products', () => {
    cart().setQuantity(backpack.id, 5);

    expect(cart().items).toEqual({
      1: { product: backpack, quantity: 5 },
      2: { product: tShirt, quantity: 1 },
    });
  });

  it('rounds a fractional quantity down', () => {
    cart().setQuantity(backpack.id, 2.5);

    expect(cart().items[backpack.id]?.quantity).toBe(2);
  });

  it.each([0, -1, 0.5])('removes the product at quantity %s', (quantity) => {
    cart().setQuantity(backpack.id, quantity);

    expect(cart().items).toEqual({ 2: { product: tShirt, quantity: 1 } });
  });

  it.each([NaN, Infinity])('ignores %s', (quantity) => {
    const before = cart().items;

    cart().setQuantity(backpack.id, quantity);

    expect(cart().items).toBe(before);
  });

  it('does not mutate the previous items', () => {
    const before = cart().items;

    cart().setQuantity(backpack.id, 5);

    expect(before[backpack.id]?.quantity).toBe(1);
  });
});

describe('increment', () => {
  it('increases the quantity by 1', () => {
    cart().addItem(backpack);

    cart().increment(backpack.id);

    expect(cart().items[backpack.id]?.quantity).toBe(2);
  });
});

describe('decrement', () => {
  it('decreases the quantity by 1', () => {
    cart().addItem(backpack);
    cart().setQuantity(backpack.id, 3);

    cart().decrement(backpack.id);

    expect(cart().items[backpack.id]?.quantity).toBe(2);
  });

  it('removes the product at quantity 1', () => {
    cart().addItem(backpack);

    cart().decrement(backpack.id);

    expect(cart().items).toEqual({});
  });
});

describe('unknown product id', () => {
  it.each([
    ['removeItem', () => cart().removeItem(999)],
    ['setQuantity', () => cart().setQuantity(999, 5)],
    ['increment', () => cart().increment(999)],
    ['decrement', () => cart().decrement(999)],
  ])('%s leaves the cart unchanged', (_name, action) => {
    cart().addItem(backpack);
    const before = cart().items;

    action();

    expect(cart().items).toBe(before);
  });
});
