import { test, expect } from '@playwright/test';

test.describe('Navbar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders navigation links', async ({ page }) => {
    await expect(page.getByRole('link', { name: /home/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /dashboard/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /income/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /expenses/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /goals/i })).toBeVisible();
  });

  test('shows Sign In when user is not authenticated', async ({ page }) => {
    await expect(page.getByText(/sign in/i)).toBeVisible();
    await expect(page.getByText(/sign out/i)).not.toBeVisible();
  });
});
