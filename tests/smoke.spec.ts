import { test, expect } from '@playwright/test';

// WalletConnect/Reown reject the placeholder project id used when
// VITE_WALLETCONNECT_PROJECT_ID is not set (see playwright.config.js).
const PLACEHOLDER_PROJECT_ID = 'projectId=smoke-test-project-id';

test('production build loads and shows the connect wallet button', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const url = msg.location().url;
    if (url.includes(PLACEHOLDER_PROJECT_ID)) return;
    errors.push(`${msg.text()} @ ${url}`);
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await expect(page).toHaveTitle(/Web3 Horoscope/);
  await expect(page.getByRole('heading', { name: /Web3 Horoscope/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /connect wallet/i })).toBeVisible();
  await page.waitForLoadState('networkidle');

  expect(errors, `console errors:\n${errors.join('\n')}`).toEqual([]);
});
