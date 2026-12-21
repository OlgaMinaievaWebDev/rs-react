import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.

test('User opens the application and is redirected to the character catalog', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL('/characters?page=1');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
});
