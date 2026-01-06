import { test, expect } from '@playwright/test';

test.describe('Smoke Test', () => {
  test('Home page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/(Home|Next\.js)/i);
  });
});
