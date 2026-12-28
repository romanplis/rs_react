import { expect, test } from '@playwright/test';
import { cartSummary, mockProductsApi, productCard, productsFixture } from './support';

test.beforeEach(async ({ page }) => {
  await mockProductsApi(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Travel Backpack to cart' }).click();
  await page.getByRole('button', { name: 'Increase quantity of Travel Backpack' }).click();
  await expect(cartSummary(page)).toContainText('2 items');
});

test('cart persists across client-side navigation', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Main' });

  await nav.getByRole('link', { name: /^Cart/u }).click();
  await expect(page.getByRole('heading', { name: 'Your cart' })).toBeVisible();
  await expect(page.getByRole('spinbutton', { name: 'Quantity of Travel Backpack' })).toHaveValue(
    '2',
  );
  await expect(cartSummary(page)).toContainText('2 items');

  await nav.getByRole('link', { name: 'Catalog' }).click();
  await expect(productCard(page, 'Travel Backpack').getByRole('spinbutton')).toHaveValue('2');
});

test('cart persists across reloads (localStorage)', async ({ page }) => {
  await page.reload();
  await expect(cartSummary(page)).toContainText('2 items');
  await expect(cartSummary(page)).toContainText('$219.90');

  // A direct visit to /cart (fresh page load) also sees the saved cart.
  await page.goto('/cart');
  await expect(page.getByRole('spinbutton', { name: 'Quantity of Travel Backpack' })).toHaveValue(
    '2',
  );
});

test('restored cart picks up a changed price', async ({ page }) => {
  await expect(cartSummary(page)).toContainText('$219.90');

  await mockProductsApi(
    page,
    productsFixture.map((product) =>
      product.title === 'Travel Backpack' ? { ...product, price: 80 } : product,
    ),
  );
  await page.goto('/cart');

  await expect(page.getByText(/^Total:/u)).toHaveText('Total: $160.00');
  await expect(cartSummary(page)).toContainText('2 items');
  await expect(cartSummary(page)).toContainText('$160.00');
});
