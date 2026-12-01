import { expect, test, type Page } from '@playwright/test';
import { collectErrors, isDemoBuild, PHONE } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The job/ })).toBeVisible();
}

test('from the job to a receipt: five steps in the order an electrician scopes a job, a review, and an honest receipt', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The job' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /EV charger installation/ }).check();
  await page.getByRole('radio', { name: 'On a driveway' }).check();
  await page.getByRole('radio', { name: 'About 5 to 15 metres' }).check();
  await page.getByRole('radio', { name: 'I’d like advice' }).check();
  // The property questions wait for their own step.
  await expect(page.getByRole('group', { name: 'What kind of property is it?' })).toBeHidden();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The property/ })).toBeFocused();
  await page.getByRole('radio', { name: 'A house' }).check();
  await page.getByRole('radio', { name: 'Switches and at least one “T” or “Test” button' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Where and when/ })).toBeFocused();
  await page.getByLabel('Area or neighbourhood').fill('Horsforth');
  await page.getByLabel(/Postcode/).fill('LS18 4AA');
  await page.getByRole('radio', { name: 'In one to three months' }).check();
  await page.getByLabel(/Anything else we should know/).fill('The consumer unit is in the garage.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@visitor.example');
  await page.getByRole('radio', { name: 'Email' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  // Four breakers switched on: the steps already done.
  await expect(page.locator('.steps li.done')).toHaveCount(4);
  const review = page.locator('.review');
  await expect(review).toContainText('EV charger installation');
  await expect(review).toContainText('On a driveway');
  await expect(review).toContainText('A house');
  await expect(review).toContainText('Horsforth, LS18 4AA');
  await expect(review).toContainText('In one to three months');
  await expect(page.getByText('This asks for a quotation — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  if (await isDemoBuild(page)) {
    await expect(receipt).toContainText('Demo request recorded');
    await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  }
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you accept the quotation.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The job/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /^Rewiring/ })).toBeFocused();
  await page.getByRole('radio', { name: /^Rewiring/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose an option.');
  const group = page.getByRole('group', { name: 'How much needs rewiring?' });
  await expect(group).toHaveAttribute('aria-describedby', /error/);
});

test('fault finding: "danger now" shows the safety notice at once — call 105 or 999, not a quotation', async ({ page }) => {
  await openForm(page, '?service=fault-finding');
  await expect(page.locator('.notice--urgent')).toHaveCount(0);
  await page.getByRole('group', { name: /burning smell, scorching/ }).getByRole('radio', { name: 'Yes' }).check();
  const notice = page.locator('.notice--urgent');
  await expect(notice).toBeVisible();
  await expect(notice).toHaveAttribute('role', 'alert');
  await expect(notice).toContainText('This form is not for danger.');
  await expect(notice).toContainText('105');
  await expect(notice).toContainText('999');
  // It promises no response time and offers no call-out.
  expect(await notice.innerText()).not.toMatch(/24\s*\/\s*7|within|minutes|call-?out/i);
  await page.getByRole('group', { name: /burning smell, scorching/ }).getByRole('radio', { name: 'No' }).check();
  await expect(notice).toHaveCount(0);
});

test('the form names what it never asks for, and offers the safety guidance before anything else', async ({ page }) => {
  await openForm(page);
  const inline = page.locator('.safety-inline');
  await expect(inline).toBeVisible();
  await inline.locator('summary').click();
  await expect(inline).toContainText('105 in Great Britain');
  await page.getByRole('radio', { name: /^Lighting design/ }).check();
  await page.getByRole('checkbox', { name: 'Kitchen' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'A flat or apartment' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Please don’t include alarm or key-safe codes, or bank or card details.')).toBeVisible();
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=sockets-and-circuits');
  await expect(page.getByRole('radio', { name: /Extra sockets and circuits/ })).toBeChecked();
  await page.getByRole('checkbox', { name: 'An outside socket' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'A bungalow' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or neighbourhood').fill('Armley');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call' }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0113 496 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the property/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The property/ })).toBeFocused();
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo dashboard only (the live rehearsal pauses a live business)');
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: PHONE })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
