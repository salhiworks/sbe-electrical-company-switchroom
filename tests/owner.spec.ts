// The owner's side, in the demo: the engine's own dashboard at /admin/ (never
// a starter's). A visitor's request reaches the leads — an urgent one marked
// as such — and a change of words published in the dashboard reaches the
// website at once. The demo never contacts Supabase, Resend or anyone else.
import { expect, test } from '@playwright/test';
import { isDemoBuild, recordRequests, toDetailsStep } from './site';

test.beforeEach(async ({ page }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo build only (the live rehearsal covers the live dashboard)');
});

test('a request sent on the website arrives in the demo dashboard’s leads', async ({ page }) => {
  await toDetailsStep(page, 'Roundhay');
  await page.getByRole('button', { name: 'Fill in fictional sample details' }).click();
  const name = await page.getByLabel('Your name').inputValue();
  expect(name).not.toBe('');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Send request' }).click();
  const reference = (await page.locator('.receipt-reference').innerText()).trim();
  expect(reference).toMatch(/^DEMO/);
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/leads');
  const lead = page.getByRole('link', { name: new RegExp(name) }).first();
  await expect(lead).toBeVisible();
  await expect(lead).toContainText('Consumer unit upgrades');
  await lead.click();
  await expect(page.getByText(reference).first()).toBeVisible();
  await expect(page.getByText('Roundhay').first()).toBeVisible();
});

test('the owner edits the headline and the accent, publishes, and the website shows them at once', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/website');
  await page.getByRole('link', { name: 'Brand' }).first().click();
  await page.getByText('Neutral blue', { exact: true }).click();
  await page.getByRole('link', { name: 'Home page — top' }).first().click();
  await page.getByLabel('Headline', { exact: true }).fill('Safe circuits, *clearly quoted.*');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByText(/Draft saved/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Publish' }).click();
  const confirm = page.getByRole('alertdialog', { name: /Publish your changes/ });
  await confirm.getByRole('button', { name: 'Publish' }).click();
  await expect(confirm).toBeHidden();
  await expect(page.getByText(/Published now/).first()).toBeVisible();
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Safe circuits, clearly quoted.');
  await expect(page.locator('.hero-title em')).toHaveText('clearly quoted.');
  expect(await page.locator('.site').evaluate((el) => getComputedStyle(el).getPropertyValue('--accent').trim())).toBe('#1f5a9a');
  // The switched-on breaker takes the owner's accent.
  expect(await page.locator('.way-slot.is-on .way-lever').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(31, 90, 154)');
});

test('the demo, website and dashboard, never contacts Supabase or Resend — or any other site', async ({ page, baseURL }) => {
  test.setTimeout(90_000);
  const urls = recordRequests(page);
  for (const path of ['/', '/services/', '/services/fault-finding/', '/projects/', '/projects/a-car-on-charge/', '/about/', '/areas/', '/contact/', '/privacy/']) await page.goto(path, { waitUntil: 'networkidle' });
  await toDetailsStep(page, 'Meanwood');
  await page.getByRole('button', { name: 'Fill in fictional sample details' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeVisible();
  await page.goto('/admin/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /sign in/i }).first().click();
  for (const hash of ['#/leads', '#/website', '#/services', '#/projects', '#/settings', '#/settings/email']) {
    await page.goto('/admin/' + hash, { waitUntil: 'networkidle' });
  }
  const origin = new URL(baseURL!).origin;
  expect(urls.filter((u) => /supabase|resend/i.test(u)), 'Supabase or Resend').toEqual([]);
  expect(urls.filter((u) => !u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('blob:')), 'any other host').toEqual([]);
});
