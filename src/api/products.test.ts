import { backpack } from '../test/fixtures';
import { PRODUCTS_URL, fetchProducts, isProduct } from './products';

function stubFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn(() => Promise.resolve(new Response(JSON.stringify(body), { status })));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('fetchProducts', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('requests the FakeStore products endpoint', async () => {
    const fetchMock = stubFetch([]);
    await fetchProducts();
    expect(fetchMock).toHaveBeenCalledWith(PRODUCTS_URL);
  });

  it('returns valid products and drops extra fields', async () => {
    stubFetch([{ ...backpack, description: 'long text', rating: { rate: 4 } }]);
    await expect(fetchProducts()).resolves.toEqual([backpack]);
  });

  it('skips malformed entries', async () => {
    stubFetch([backpack, { id: 'oops' }, null]);
    await expect(fetchProducts()).resolves.toEqual([backpack]);
  });

  it('throws on HTTP errors', async () => {
    stubFetch({ message: 'boom' }, 500);
    await expect(fetchProducts()).rejects.toThrow('HTTP 500');
  });

  it('throws when the response is not an array', async () => {
    stubFetch({ products: [] });
    await expect(fetchProducts()).rejects.toThrow('Unexpected response format');
  });
});

describe('isProduct', () => {
  it('accepts a product and rejects other values', () => {
    expect(isProduct(backpack)).toBe(true);
    expect(isProduct({ ...backpack, price: '10' })).toBe(false);
    expect(isProduct('product')).toBe(false);
  });
});
