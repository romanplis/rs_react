import { useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import { useProductsStore } from '../store/productsStore';

export function CatalogPage() {
  const items = useProductsStore((state) => state.items);
  const status = useProductsStore((state) => state.status);
  const error = useProductsStore((state) => state.error);
  const load = useProductsStore((state) => state.load);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section aria-labelledby="catalog-heading">
      <h1 id="catalog-heading">Products</h1>

      {(status === 'idle' || status === 'loading') && <output>Loading products…</output>}

      {status === 'error' && (
        <div role="alert" className="error">
          <p>Could not load products: {error}</p>
          <button type="button" className="button" onClick={() => void load()}>
            Retry
          </button>
        </div>
      )}

      {status === 'success' && (
        <ul className="grid">
          {items.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
