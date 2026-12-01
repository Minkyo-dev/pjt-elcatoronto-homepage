import {expect, test} from './fixtures';

test.describe('donate page', () => {
  test('dark hero CTA jumps to the donation options', async ({page}) => {
    await page.goto('/en/get-involved/donate');
    await expect(page.getByRole('heading', {level: 1, name: 'Help Keep Mentorship Free'})).toBeVisible();
    const hero = page.locator('[data-cid="DON-01"]');
    expect((await hero.boundingBox())?.y).toBe(0);
    await expect(hero.getByRole('img')).toHaveCount(1);
    await expect(page.getByRole('link', {name: 'Make a Donation'})).toHaveAttribute('href', '#donation-options');
  });

  test('explains what a gift supports and drops the removed sections', async ({page}) => {
    await page.goto('/en/get-involved/donate');
    await expect(page.getByRole('region', {name: 'What Your Gift Supports'}).getByRole('heading', {level: 3})).toHaveText([
      'Scholarships',
      'Seminars & Workshops',
      'Community Events',
    ]);
    for (const cid of ['DON-03', 'DON-04', 'DON-06']) await expect(page.locator(`[data-cid="${cid}"]`)).toHaveCount(0);
  });

  test('preset amounts and frequency update the summary', async ({page}) => {
    await page.goto('/en/get-involved/donate');
    const options = page.getByRole('region', {name: 'Choose Your Gift'});
    await expect(options.getByText('You Are Giving CA$50.')).toBeVisible();
    await options.getByText('CA$100', {exact: true}).click();
    await expect(options.getByText(/You Are Giving CA\$100\.$/)).toBeVisible();
    await expect(options.getByText('Supports one month of program operations for a mentoring group.')).toBeVisible();
    await options.getByText('Monthly', {exact: true}).click();
    await expect(options.getByText('You Are Giving CA$100 Every Month.')).toBeVisible();
  });

  test('custom amounts are validated before the demo notice', async ({page}) => {
    await page.goto('/en/get-involved/donate');
    const options = page.getByRole('region', {name: 'Choose Your Gift'});
    await options.getByText('Other', {exact: true}).click();
    const other = options.getByLabel(/Other amount/);
    await other.fill('3');
    await options.getByRole('button', {name: 'Continue'}).click();
    await expect(options.getByText('The minimum amount is $5.')).toBeVisible();
    await expect(other).toBeFocused();
    await other.fill('3.5');
    await expect(options.getByText('Enter a whole-dollar amount.')).toBeVisible();
    await other.fill('50');
    await options.getByRole('button', {name: 'Continue'}).click();
    await expect(options.getByText('Demo — no payment was processed.')).toBeVisible();
  });
});
