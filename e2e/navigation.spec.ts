import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('can navigate to home page', async ({ page }) => {
    await page.getByRole('link', { name: /home/i }).first().click();
    await expect(page).toHaveURL('/');
  });

  test('can navigate to dashboard page', async ({ page }) => {
    await page.getByRole('link', { name: /dashboard/i }).click();
    await expect(page).toHaveURL(/dashboard/);
  });

  test('can navigate to incomes page', async ({ page }) => {
    await page.getByRole('link', { name: /income/i }).click();
    await expect(page).toHaveURL(/incomes/);
  });

  test('can navigate to expenses page', async ({ page }) => {
    await page.getByRole('link', { name: /expenses/i }).click();
    await expect(page).toHaveURL(/expenses/);
  });

  test('can navigate to goals page', async ({ page }) => {
    await page.getByRole('link', { name: /goals/i }).click();
    await expect(page).toHaveURL(/goals/);
  });
});
