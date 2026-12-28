import { expect, test } from '@playwright/test';
import { mockProductsApi } from './support';

test.use({ colorScheme: 'light' });

test.beforeEach(async ({ page }) => {
  await mockProductsApi(page);
  await page.goto('/');
});

test('toggles the theme for the whole page and remembers it', async ({ page }) => {
  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: /light theme/iu });

  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  const lightBackground = await page.evaluate(
    () => getComputedStyle(document.body).backgroundColor,
  );

  await toggle.click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  // The background animates (CSS transition), so poll until it settles on a new colour.
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
    .not.toBe(lightBackground);

  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('button', { name: /light theme/iu }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
});

test.describe('with a dark OS preference', () => {
  test.use({ colorScheme: 'dark' });

  test('starts in dark mode', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});
