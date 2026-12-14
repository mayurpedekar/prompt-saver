// Playwright regression suite — run on a machine with browsers installed:
//   npm i -D @playwright/test && npx playwright install chromium
//   npm run build && npx astro preview --port 4321 &
//   npx playwright test tests/browser/
// Not executed in the Muse VM (Chromium blocked by platform policy).
import { test, expect } from '@playwright/test';
const BASE = process.env.PS_BASE_URL ?? 'http://localhost:4321';

test('public navigation + template search', async ({ page }) => {
  await page.goto(BASE + '/templates/');
  await page.getByLabel('Search templates').fill('keyword');
  await expect(page.getByText('Keyword Research Prompt')).toBeVisible();
});
test('template variables + copy', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(BASE + '/templates/seo/keyword-research/');
  await page.locator('[data-var="topic"]').fill('email marketing');
  await expect(page.locator('#tpl-preview')).toContainText('email marketing');
  await page.getByRole('button', { name: 'Copy customized prompt' }).click();
  await expect(page.locator('#copy-status')).toContainText('copied');
});
test('prompt CRUD + IndexedDB persistence', async ({ page }) => {
  await page.goto(BASE + '/app/');
  await page.keyboard.press('n');
  await page.getByLabel(/title/i).first().fill('Regression prompt');
  await page.locator('textarea').first().fill('Say {greeting}');
  await page.keyboard.press('Control+Enter');
  await page.reload();
  await expect(page.getByText('Regression prompt')).toBeVisible();
});
test('command palette + shortcuts', async ({ page }) => {
  await page.goto(BASE + '/app/');
  await page.keyboard.press('Control+k');
  await expect(page.getByPlaceholder(/search|command/i)).toBeVisible();
  await page.keyboard.press('Escape');
});
test('save-to-library valid + invalid ID', async ({ page }) => {
  page.on('dialog', d => d.accept());
  await page.goto(BASE + '/app/?template=coding/code-review');
  await expect(page.getByText('Code Review Prompt')).toBeVisible();
  await page.goto(BASE + '/app/?template=../../etc/passwd');
  await expect(page.getByText(/not valid/i)).toBeVisible();
});
test('no tracking requests; responsive overflow', async ({ page }) => {
  const bad: string[] = [];
  page.on('request', r => { if (/googletagmanager|adsbygoogle|google-analytics/.test(r.url())) bad.push(r.url()); });
  for (const w of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.goto(BASE + '/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    expect(overflow).toBe(false);
  }
  expect(bad).toEqual([]);
});
test('origin isolation (two ports)', async ({ page }) => {
  // Serve dist-public on :4401 and dist-app on :4402, set PS_PUBLIC/PS_APP.
  const pub = process.env.PS_PUBLIC, app = process.env.PS_APP;
  test.skip(!pub || !app, 'set PS_PUBLIC/PS_APP origins');
  await page.goto(pub + '/templates/coding/code-review/');
  await page.getByRole('link', { name: /save to my library/i }).first().click();
  await expect(page).toHaveURL(new RegExp(app!.replace(/[/.]/g, '\\$&')));
});
