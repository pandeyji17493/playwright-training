import { test, expect } from '@playwright/test';

test('Open Google and check title', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});