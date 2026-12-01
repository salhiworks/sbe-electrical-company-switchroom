import { expect, test } from '@playwright/test';
import { collectErrors, isDemoBuild, PAGES, PHONE, sideways, solidPng, WIDTHS } from './site';

test.describe('every page', () => {
  for (const path of PAGES) {
    test(`${path} — one h1, no errors, every image described, nothing sideways`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(path, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main')).toBeVisible();
      expect(await page.locator('img:not([alt])').count()).toBe(0);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        expect(await sideways(page), `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
      expect(errors).toEqual([]);
    });
  }
});

test('a built page is drawn once: when nothing changed since the build, its live refresh changes nothing', async ({ page }) => {
  for (const path of ['/', '/projects/warm-led-strips-in-a-kitchen/', '/services/rewiring/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-live-data', 'unchanged');
  }
});

test('an unknown address answers 404 with a "Page not found" page and the way back', async ({ page }) => {
  const errors = collectErrors(page);
  const response = await page.goto('/no-such-page/', { waitUntil: 'networkidle' });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Home' }).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('the header menu works on a phone, and the current page is marked', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about/');
  const menu = page.locator('.nav-narrow summary');
  await expect(menu).toBeVisible();
  await menu.click();
  const about = page.locator('.nav-narrow').getByRole('link', { name: 'About' });
  await expect(about).toHaveAttribute('aria-current', 'page');
  await page.locator('.nav-narrow').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/\/services\/$/);
});

test('the board: one breaker per service; switching one on lights it and shows its circuit chart', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const board = page.locator('#the-board');
  const ways = board.getByRole('button', { pressed: true }).or(board.getByRole('button', { pressed: false }));
  await expect(ways).toHaveCount(7);
  const first = board.getByRole('button', { name: /C1 Rewiring/ });
  await expect(first).toHaveAttribute('aria-pressed', 'true');
  await expect(board.getByRole('heading', { level: 3, name: 'Rewiring' })).toBeVisible();
  const ev = board.getByRole('button', { name: /C5 EV chargers/ });
  await ev.click();
  await expect(ev).toHaveAttribute('aria-pressed', 'true');
  await expect(first).toHaveAttribute('aria-pressed', 'false');
  await expect(board.getByRole('heading', { level: 3, name: 'EV charger installation' })).toBeVisible();
  await expect(board.locator('.chart')).toContainText('From £950');
  // The lever moved up and the lamp lit: the "on" state is drawn, not only announced.
  await expect.poll(() => board.locator('.way-slot.is-on .way-lamp').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(242, 178, 51)');
  // Its request link opens the form with that service chosen.
  await board.getByRole('link', { name: /Request a quote for ev charger installation/i }).click();
  await expect(page).toHaveURL(/\/quote\/\?service=ev-charger-installation$/);
  await expect(page.getByRole('radio', { name: /EV charger installation/ })).toBeChecked();
  // The main switch opens the request form.
  await page.goto('/');
  await expect(board.getByRole('link', { name: /Main Request a quote/ })).toHaveAttribute('href', '/quote/');
  // The keyboard reaches and switches a breaker.
  const fault = board.getByRole('button', { name: /C7 Fault finding/ });
  await fault.focus();
  await page.keyboard.press('Enter');
  await expect(fault).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test('the safety notice: on the home page, the contact page (#safety) and the request form — never an emergency promise', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'A request form is not an emergency line.' }).first()).toBeVisible();
  await page.getByRole('link', { name: 'What to do now' }).click();
  await expect(page).toHaveURL(/\/contact\/#safety$/);
  await expect(page.locator('#safety')).toBeInViewport();
  for (const path of ['/', '/services/', '/contact/', '/quote/']) {
    await page.goto(path);
    const body = await page.locator('body').innerText();
    expect(body, path).not.toMatch(/24\s*\/\s*7|24 hours|emergency call-?out|any time of (the )?day/i);
  }
});

test('projects: filtering by service, and the demonstration label on every project', async ({ page }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo projects only');
  await page.goto('/projects/', { waitUntil: 'networkidle' });
  await expect(page.locator('.job')).toHaveCount(5);
  await page.getByRole('button', { name: 'Lighting design and installation' }).click();
  await expect(page.locator('.job')).toHaveCount(2);
  await expect(page.getByRole('status')).toHaveText('2 projects shown');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('.job')).toHaveCount(5);
  await page.goto('/projects/a-car-on-charge/');
  await expect(page.getByText("Demonstration project — stock photographs, not this business's own work.")).toBeVisible();
});

test('before and after: an owner pairs two photos, and visitors get a slider that works with the keyboard', async ({ page }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo dashboard only');
  // The bundled demo has no before/after (no genuine matching stock pair exists), so the owner adds
  // one in the demo dashboard — with two plain synthetic images, never unrelated photographs.
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/projects');
  await page.getByRole('link', { name: /Two pendants in a white room/ }).first().click();
  await page.locator('#sbe-photos input[type=file]').setInputFiles([
    { name: 'before.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [168, 150, 132]) },
    { name: 'after.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [47, 74, 63]) },
  ]);
  for (const [n, role] of [[2, 'Before'], [3, 'After']] as const) {
    await page.getByLabel(`Describe photo ${n}`).fill(`Test image ${role.toLowerCase()}`);
    await page.locator('#sbe-photos .sbe-image-card').nth(n - 1).getByLabel('Shows').selectOption({ label: role });
  }
  await page.getByRole('button', { name: 'Save photos' }).click();
  await expect(page.getByText('Photos saved')).toBeVisible();
  await page.goto('/projects/two-pendants-in-a-white-room/', { waitUntil: 'networkidle' });
  const slider = page.getByRole('slider', { name: /Compare before and after/ });
  await expect(slider).toHaveValue('50');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('52');
  await expect(slider).toHaveAttribute('aria-valuetext', '52% before, 48% after');
});

test('the demo is never indexed and says it is a demo on every page', async ({ page, request }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo build only (seo.spec.ts covers a live build)');
  for (const path of ['/', '/services/rewiring/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.getByRole('note').first()).toContainText('Demo website');
  }
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  void PHONE;
});
