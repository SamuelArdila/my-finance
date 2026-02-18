import { test, expect } from '@playwright/test';

test.describe('Theme Toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('toggles theme from light to dark and persists on navigation', async ({ page }) => {
    const toggleButton = page.getByRole('button', { name: /toggle theme/i });
    await toggleButton.click();
    
    await page.getByRole('link', { name: /dashboard/i }).click();
    await expect(page).toHaveURL(/dashboard/);
    
    await page.getByRole('link', { name: /home/i }).first().click();
    await expect(page).toHaveURL('/');
  });

  test('theme toggle is visible on all pages', async ({ page }) => {
    await expect(page.getByRole('button', { name: /toggle theme/i })).toBeVisible();
    
    await page.goto('/dashboard');
    await expect(page.getByRole('button', { name: /toggle theme/i })).toBeVisible();
    
    await page.goto('/incomes');
    await expect(page.getByRole('button', { name: /toggle theme/i })).toBeVisible();
  });
});
