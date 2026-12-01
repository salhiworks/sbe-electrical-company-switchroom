import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PAGES, toDetailsStep } from './site';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const scan = async (page: Page) => (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`);

for (const path of [...PAGES, '/no-such-page/']) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(await scan(page)).toEqual([]);
  });
}

test('axe: the board with another circuit switched on', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('#the-board').getByRole('button', { name: /C6/ }).click();
  expect(await scan(page)).toEqual([]);
});

test('axe: the request form, step by step, with errors showing, the urgent notice, and the receipt', async ({ page, browserName }) => {
  // Firefox 159 (Playwright's build) crashes the page when the form moves on after axe-core has run on it
  // (collection TESTING.md, Phase 07B). Test tooling, not a visitor-facing crash: kept in Chromium and WebKit.
  test.skip(browserName === 'firefox', 'Firefox crashes after axe-core runs mid-form (test tooling, documented in TESTING.md)');
  await page.goto('/quote/?service=fault-finding', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Continue' }).click(); // errors shown
  expect(await scan(page)).toEqual([]);
  await page.getByRole('group', { name: /burning smell, scorching/ }).getByRole('radio', { name: 'Yes' }).check();
  await expect(page.locator('.notice--urgent')).toBeVisible();
  expect(await scan(page)).toEqual([]);
  await toDetailsStep(page);
  expect(await scan(page)).toEqual([]);
  await page.getByLabel('Your name').fill('Alex Example');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0113 496 0777');
  await page.getByRole('button', { name: 'Continue' }).click();
  expect(await scan(page)).toEqual([]);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeVisible();
  expect(await scan(page)).toEqual([]);
});

test('keyboard: the skip link leads to the content and focus is always visible', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.keyboard.press(tab);
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press(tab);
    const outline = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return 'none';
      const s = getComputedStyle(el);
      return s.outlineStyle === 'none' || s.outlineWidth === '0px' ? 'none' : s.outlineStyle;
    });
    expect(outline).not.toBe('none');
  }
});

test('reduced motion: the breakers and links move without a transition', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  expect(await page.locator('.link-arrow').first().evaluate((el) => getComputedStyle(el, '::after').transitionDuration)).toBe('0s');
  expect(await page.locator('.way-lever').first().evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s');
  await context.close();
});

test('touch targets: links and buttons in the header, board, form and footer are at least 44 px high', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/quote/', '/projects/sockets-and-usb-on-a-grey-wall/', '/contact/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('header a, header summary, main button, main .choice, main .link-arrow, main .way, footer a, .crumbs a, .hero-safety a, .safety-inline summary')]
        .filter((el) => el.offsetParent !== null)
        .filter((el) => el.getBoundingClientRect().height < 44)
        .map((el) => `${el.tagName.toLowerCase()}.${el.className}: ${Math.round(el.getBoundingClientRect().height)}px "${el.textContent?.trim().slice(0, 30)}"`),
    );
    expect(small, path).toEqual([]);
  }
});
