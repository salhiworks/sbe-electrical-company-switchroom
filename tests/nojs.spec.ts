import { expect, test } from '@playwright/test';
import { PAGES, PHONE } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your request');
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: new RegExp(`phone \\(${PHONE}\\)`) })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('the board still leads to every service: its breakers are links, the first circuit is shown', async ({ page }) => {
    await page.goto('/');
    const board = page.locator('#the-board');
    await expect(board.locator('a.way[href^="/services/"]')).toHaveCount(7);
    await expect(board.getByRole('heading', { level: 3, name: 'Rewiring' })).toBeVisible();
    await board.getByRole('link', { name: /C4 Sockets & circuits/ }).click();
    await expect(page).toHaveURL(/\/services\/sockets-and-circuits\/$/);
  });

  test('a service page carries its description, its price and what is included', async ({ page }) => {
    await page.goto('/services/consumer-unit-upgrades/');
    await expect(page.getByRole('heading', { level: 1, name: 'Consumer unit upgrades' })).toBeVisible();
    await expect(page.getByText('From £650')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.getByText('Labelled circuits and a clear chart')).toBeVisible();
  });

  test('a project page shows every photograph of the project, described', async ({ page }) => {
    await page.goto('/projects/sockets-and-usb-on-a-grey-wall/');
    const photos = page.locator('.project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    expect(await photos.count()).toBeGreaterThanOrEqual(2);
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
