import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { useCartStore } from '../store/cartStore';
import { useProductsStore } from '../store/productsStore';
import { CartFlyout } from './CartFlyout';
import { Header } from './Header';

export function Layout() {
  const products = useProductsStore((state) => state.items);
  const load = useProductsStore((state) => state.load);
  const syncProducts = useCartStore((state) => state.syncProducts);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    syncProducts(products);
  }, [products, syncProducts]);

  return (
    <>
      <Header />
      <div className="container">
        <main className="content">
          <Outlet />
        </main>
        <CartFlyout />
      </div>
    </>
  );
}
