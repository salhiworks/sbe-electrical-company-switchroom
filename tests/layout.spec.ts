// Phone-width guards: buttons that fit, a board that fits, grids that follow their count.
import { expect, test, type Page } from '@playwright/test';
import { toDetailsStep } from './site';

const NARROW = [320, 360, 390];
const CTA_PAGES = ['/', '/contact/', '/services/ev-charger-installation/', '/services/inspection-and-testing/', '/quote/', '/no-such-page/'];

const measureButtons = (page: Page) =>
  page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    return [...document.querySelectorAll<HTMLElement>('.button')]
      .filter((el) => el.offsetParent)
      .map((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const lines = new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top))).size;
        const box = el.getBoundingClientRect();
        return { text: el.textContent?.trim() ?? '', lines, height: box.height, overflow: box.left < -0.5 || box.right > vw + 0.5 || el.scrollWidth > el.clientWidth + 1 };
      });
  });

for (const width of NARROW) {
  test(`at ${width} px every button label fits in at most two lines, inside its frame, 44 px or taller`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of CTA_PAGES) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      for (const b of await measureButtons(page)) {
        expect.soft(b.lines, `${path} "${b.text}"`).toBeLessThanOrEqual(2);
        expect.soft(b.overflow, `${path} "${b.text}" overflows`).toBe(false);
        expect.soft(b.height, `${path} "${b.text}" target`).toBeGreaterThanOrEqual(44);
      }
    }
  });

  test(`at ${width} px the board keeps every breaker inside the enclosure, labels readable`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const rail = document.querySelector('.board-rail')!.getBoundingClientRect();
      return [...document.querySelectorAll<HTMLElement>('.way')].map((w) => {
        const b = w.getBoundingClientRect();
        const label = w.querySelector<HTMLElement>('.way-label')!;
        return { inside: b.left >= rail.left - 0.5 && b.right <= rail.right + 0.5, width: b.width, clipped: label.scrollWidth > label.clientWidth + 1 };
      });
    });
    expect(r).toHaveLength(8);
    for (const w of r) {
      expect(w.inside).toBe(true);
      expect(w.clipped).toBe(false);
      expect(w.width).toBeGreaterThanOrEqual(44);
    }
  });
}

test('Back and Send request share one row at 320 px, each label on one line', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await toDetailsStep(page);
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Send request' })).toBeVisible();
  const nav = (await measureButtons(page)).filter((b) => b.text === 'Back' || b.text === 'Send request');
  expect(nav).toHaveLength(2);
  for (const b of nav) {
    expect(b.lines, b.text).toBe(1);
    expect(b.overflow, b.text).toBe(false);
  }
});

test('project grids leave no half-empty last row', async ({ page }) => {
  for (const [width, path] of [
    [1440, '/projects/'],
    [768, '/projects/'],
    [1440, '/'],
    [768, '/'],
    [1440, '/projects/back-boxes-in-fresh-plaster/'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path, { waitUntil: 'networkidle' });
    const rows = await page.locator('.jobs').last().evaluate((grid) => {
      const g = grid.getBoundingClientRect();
      const cs = getComputedStyle(grid);
      const inner = g.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const byRow = new Map<number, number>();
      for (const c of grid.children) {
        const b = c.getBoundingClientRect();
        byRow.set(Math.round(b.top), (byRow.get(Math.round(b.top)) ?? 0) + b.width);
      }
      return [...byRow.values()].map((w) => w / inner);
    });
    for (const filled of rows) expect(filled, `${width} ${path}`).toBeGreaterThan(0.9);
  }
});
