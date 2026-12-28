import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';

export const PRODUCTS_URL = 'https://fakestoreapi.com/products';

interface ProductFixture {
  id: number;
  title: string;
  price: number;
}

export const productsFixture: ProductFixture[] = JSON.parse(
  readFileSync(new URL('fixtures/products.json', import.meta.url), 'utf8'),
);

/**
 * Serve FakeStore API from a local fixture so specs are fast, deterministic
 * and don't depend on a third-party service being up. Call again with other products to change
 * the response: Playwright uses the most recently added route.
 */
export async function mockProductsApi(
  page: Page,
  products: ProductFixture[] = productsFixture,
): Promise<void> {
  await page.route(PRODUCTS_URL, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(products),
    }),
  );
}

export const cartSummary = (page: Page) =>
  page.getByRole('complementary', { name: 'Cart summary' });

export const productCard = (page: Page, title: string) =>
  page.getByRole('article', { name: title });
