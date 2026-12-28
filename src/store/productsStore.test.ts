import { fetchProducts } from '../api/products';
import { products, resetStores } from '../test/fixtures';
import { useProductsStore } from './productsStore';

vi.mock('../api/products', () => ({ fetchProducts: vi.fn() }));

const fetchProductsMock = vi.mocked(fetchProducts);
const store = () => useProductsStore.getState();

describe('productsStore', () => {
  beforeEach(() => {
    resetStores();
    fetchProductsMock.mockReset();
  });

  it('starts idle and empty', () => {
    expect(store()).toMatchObject({ items: [], status: 'idle', error: null });
  });

  it('loads products', async () => {
    fetchProductsMock.mockResolvedValue(products);
    const promise = store().load();
    expect(store().status).toBe('loading');
    await promise;
    expect(store()).toMatchObject({
      items: products,
      status: 'success',
      error: null,
    });
  });

  it('does not refetch once loaded or while loading', async () => {
    fetchProductsMock.mockResolvedValue(products);
    await Promise.all([store().load(), store().load()]);
    await store().load();
    expect(fetchProductsMock).toHaveBeenCalledTimes(1);
  });

  it('stores the error message on failure', async () => {
    fetchProductsMock.mockRejectedValue(new Error('Network down'));
    await store().load();
    expect(store()).toMatchObject({
      status: 'error',
      error: 'Network down',
      items: [],
    });
  });

  it('uses a generic message for non-Error failures', async () => {
    fetchProductsMock.mockRejectedValue('nope');
    await store().load();
    expect(store().error).toBe('Unknown error');
  });

  it('retries after an error', async () => {
    fetchProductsMock.mockRejectedValueOnce(new Error('fail')).mockResolvedValueOnce(products);
    await store().load();
    await store().load();
    expect(store()).toMatchObject({
      status: 'success',
      items: products,
      error: null,
    });
  });
});
