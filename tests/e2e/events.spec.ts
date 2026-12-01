import {expect, test} from './fixtures';

test.describe('events & news page', () => {
  test('opens with the featured event as a dark photo card', async ({page}) => {
    await page.goto('/en/events-news');
    await expect(page.getByRole('heading', {level: 1, name: 'Events & News'})).toBeAttached();
    const featured = page.locator('[data-cid="EVT-02"]');
    expect((await featured.boundingBox())?.y).toBe(0);
    await expect(featured.getByText('Featured Event')).toBeVisible();
    await expect(featured.getByRole('link', {name: 'Winter Networking Night'})).toHaveAttribute('href', '/en/events-news/winter-networking-night-2026');
    await expect(featured).toContainText('In person');
    await expect(featured).toContainText('EST');
  });

  test('lists upcoming events as photo cards', async ({page}) => {
    await page.goto('/en/events-news');
    const upcoming = page.getByRole('region', {name: 'Upcoming Events & Workshops'});
    await expect(upcoming.getByRole('article')).toHaveCount(4);
    await expect(upcoming.getByRole('heading', {level: 3}).first()).toHaveText('Winter Networking Night');
  });

  test('past events scroll with side buttons, oldest first', async ({page}) => {
    await page.goto('/en/events-news');
    const past = page.getByRole('region', {name: 'Past Events'});
    const cards = past.getByRole('article');
    expect(await cards.count()).toBeGreaterThan(3);
    await expect(cards.first()).toContainText('2024');
    await expect(past.getByRole('button', {name: /previous/i})).toBeHidden();
    await past.getByRole('button', {name: /next/i}).click();
    await expect(past.getByRole('button', {name: /previous/i})).toBeVisible();
  });

  test('drops the hidden design blocks', async ({page}) => {
    await page.goto('/en/events-news');
    await expect(page.getByRole('tablist', {name: 'Filter by category'})).toHaveCount(0);
    for (const cid of ['EVT-01', 'EVT-03', 'EVT-05', 'EVT-06', 'EVT-09']) await expect(page.locator(`[data-cid="${cid}"]`)).toHaveCount(0);
  });

  test('host and request forms validate', async ({page}) => {
    await page.goto('/en/events-news');
    const forms = page.getByRole('region', {name: 'Host or Request an Event'});
    await forms.getByRole('button', {name: 'Submit'}).click();
    await expect(forms.getByText('This field is required.')).toHaveCount(7);
    await expect(forms.getByLabel(/Suggested topic/)).toBeVisible();

    await forms.getByRole('tab', {name: 'Request an Event'}).click();
    await expect(forms.getByLabel(/Topic you would like/)).toBeVisible();
    await forms.getByLabel(/^Full name/).fill('Minseo');
    await forms.getByLabel(/^Email/).fill('minseo@example.com');
    await forms.getByLabel(/Topic you would like/).fill('Law school');
    await forms.getByLabel(/Your request or question/).fill('A session on law school admissions, please.');
    await forms.getByRole('button', {name: 'Submit'}).click();
    await expect(forms.getByText('Demo — nothing was sent. Your input passed validation.')).toBeVisible();
  });
});
