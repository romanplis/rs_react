import { expect, test } from '@playwright/test';
import { cartSummary, mockProductsApi, productCard } from './support';

test.beforeEach(async ({ page }) => {
  await mockProductsApi(page);
  await page.goto('/');
});

test('shows the product list', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Products', level: 1 })).toBeVisible();
  await expect(page.getByRole('article')).toHaveCount(3);
  await expect(cartSummary(page)).toContainText('Your cart is empty');
});

test('adds products to the cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Travel Backpack to cart' }).click();
  await page.getByRole('button', { name: 'Add Silver Ring to cart' }).click();

  await expect(cartSummary(page)).toContainText('2 items');
  await expect(cartSummary(page)).toContainText('$119.94');
  await expect(page.getByRole('link', { name: /^Cart/u })).toContainText('2');
});

test('changes quantity from the catalog', async ({ page }) => {
  const card = productCard(page, 'Slim Fit T-Shirt');
  await card.getByRole('button', { name: 'Add Slim Fit T-Shirt to cart' }).click();

  const increase = card.getByRole('button', {
    name: 'Increase quantity of Slim Fit T-Shirt',
  });
  await increase.click();
  await increase.click();
  await expect(card.getByRole('spinbutton')).toHaveValue('3');
  await expect(cartSummary(page)).toContainText('3 items');
  await expect(cartSummary(page)).toContainText('$66.90');

  await card.getByRole('spinbutton').fill('5');
  await expect(cartSummary(page)).toContainText('5 items');

  const decrease = card.getByRole('button', {
    name: 'Decrease quantity of Slim Fit T-Shirt',
  });
  for (let i = 0; i < 5; i += 1) {
    await decrease.click();
  }
  await expect(card.getByRole('button', { name: 'Add Slim Fit T-Shirt to cart' })).toBeVisible();
  await expect(cartSummary(page)).toContainText('Your cart is empty');
});

test('changes quantity and removes items on the cart page', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Travel Backpack to cart' }).click();
  await page.getByRole('button', { name: 'Add Silver Ring to cart' }).click();
  await cartSummary(page).getByRole('link', { name: 'Go to cart' }).click();

  await expect(page).toHaveURL(/\/cart$/u);
  await page.getByRole('button', { name: 'Increase quantity of Silver Ring' }).click();
  await expect(page.getByText(/^Total:/u)).toHaveText('Total: $129.93');

  await page.getByRole('button', { name: 'Remove Travel Backpack' }).click();
  await expect(page.getByRole('listitem')).toHaveCount(1);
  await expect(page.getByText(/^Total:/u)).toHaveText('Total: $19.98');

  await page.getByRole('button', { name: 'Clear cart' }).click();
  await expect(page.getByText(/your cart is empty/iu).first()).toBeVisible();
});
