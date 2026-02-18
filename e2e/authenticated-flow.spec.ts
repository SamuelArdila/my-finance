import { test, expect } from '@playwright/test';

test.describe('Authenticated Dashboard', () => {
  test('shows dashboard content when authenticated', async ({ page }) => {
    await page.goto('/dashboard');
    
    await expect(page.getByText('Incomes vs Expenses')).toBeVisible({ timeout: 15000 });
    await expect(page.getByText('Historical Savings')).toBeVisible();
  });

  test('shows incomes page when authenticated', async ({ page }) => {
    await page.goto('/incomes');
    
    await expect(page.getByPlaceholder('Filter incomes...')).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  });

  test('shows expenses page when authenticated', async ({ page }) => {
    await page.goto('/expenses');
    
    await expect(page.getByPlaceholder('Filter expenses...')).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  });

  test('shows goals page when authenticated', async ({ page }) => {
    await page.goto('/goals');
    
    await expect(page.getByPlaceholder('Filter goals...')).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  });
});
