import { test, expect } from '@playwright/test';

test.describe('Pages without authentication', () => {
  test('shows SignUp on dashboard when not authenticated', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('button', { name: 'Sign Up', exact: true })).toBeVisible();
  });

  test('shows SignUp on incomes when not authenticated', async ({ page }) => {
    await page.goto('/incomes');
    await expect(page.getByRole('button', { name: 'Sign Up', exact: true })).toBeVisible();
  });

  test('shows SignUp on expenses when not authenticated', async ({ page }) => {
    await page.goto('/expenses');
    await expect(page.getByRole('button', { name: 'Sign Up', exact: true })).toBeVisible();
  });

  test('shows SignUp on goals when not authenticated', async ({ page }) => {
    await page.goto('/goals');
    await expect(page.getByRole('button', { name: 'Sign Up', exact: true })).toBeVisible();
  });
});
