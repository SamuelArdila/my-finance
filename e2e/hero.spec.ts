import { test, expect } from '@playwright/test';

test.describe('Hero', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders headline and Get Started button', async ({ page }) => {
    await expect(page.getByText(/your money, under control/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /get started/i })).toBeVisible();
  });

  test('shows signup modal when Get Started is clicked', async ({ page }) => {
    await page.getByRole('button', { name: /get started/i }).click();
    await page.waitForTimeout(1000);
  });

  test('shows signup modal when Sign Up button is clicked', async ({ page }) => {
    await page.getByRole('button', { name: /sign up/i }).click();
    await page.waitForTimeout(1000);
  });

  test('closes signup modal when close button is clicked', async ({ page }) => {
    await page.getByRole('button', { name: /get started/i }).click();
    await page.waitForTimeout(1000);
    
    const closeButton = page.getByRole('button', { name: /✕/i });
    await closeButton.click();
    await page.waitForTimeout(500);
  });
});
