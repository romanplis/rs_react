import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fetchProducts } from './api/products';
import { App } from './App';
import { useCartStore } from './store/cartStore';
import { useProductsStore } from './store/productsStore';
import { backpack, products, resetStores } from './test/fixtures';

vi.mock('./api/products', () => ({ fetchProducts: vi.fn() }));

function renderAt(path: string) {
  window.history.pushState({}, '', path);
  render(<App />);
}

describe('App', () => {
  beforeEach(() => {
    resetStores();
    vi.mocked(fetchProducts).mockResolvedValue(products);
  });

  it('renders the header with navigation and the theme switch', async () => {
    renderAt('/');
    const header = screen.getByRole('banner');
    expect(within(header).getByRole('link', { name: 'Mini-shop' })).toBeInTheDocument();
    expect(within(header).getByRole('button', { name: /light theme/iu })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Products', level: 1 })).toBeInTheDocument();
  });

  it('keeps the cart when navigating between pages', async () => {
    const user = userEvent.setup();
    renderAt('/');

    await user.click(await screen.findByRole('button', { name: 'Add Backpack to cart' }));
    await user.click(screen.getByRole('button', { name: 'Add T-Shirt to cart' }));

    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: /cart/iu })).toHaveTextContent('Cart 2');

    await user.click(screen.getByRole('link', { name: 'Go to cart' }));
    expect(screen.getByRole('heading', { name: 'Your cart' })).toBeInTheDocument();
    expect(screen.getByRole('complementary', { name: 'Cart summary' })).toHaveTextContent(
      '2 items',
    );

    await user.click(within(nav).getByRole('link', { name: 'Catalog' }));
    expect(await screen.findByRole('spinbutton', { name: 'Quantity of Backpack' })).toHaveValue(1);
  });

  it('refreshes an outdated cart price on a direct visit to /cart', async () => {
    useCartStore.getState().addItem({ ...backpack, price: 50 });
    renderAt('/cart');

    const summary = screen.getByRole('complementary', { name: 'Cart summary' });
    expect(summary).toHaveTextContent('Total $50.00');
    await waitFor(() => expect(summary).toHaveTextContent('Total $109.95'));
  });

  it('keeps the last known price when the catalog fails to load', async () => {
    vi.mocked(fetchProducts).mockRejectedValue(new Error('Network down'));
    useCartStore.getState().addItem({ ...backpack, price: 50 });
    renderAt('/cart');

    await waitFor(() => expect(useProductsStore.getState().status).toBe('error'));
    expect(screen.getByRole('complementary', { name: 'Cart summary' })).toHaveTextContent(
      'Total $50.00',
    );
  });

  it('toggles the theme for the whole document', async () => {
    const user = userEvent.setup();
    renderAt('/');
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    await user.click(screen.getByRole('button', { name: /light theme/iu }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });

  it('shows a not-found page for unknown routes', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('complementary', { name: 'Cart summary' })).toBeInTheDocument();
  });
});
