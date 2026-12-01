import {expect, test} from './fixtures';

test.describe('about page', () => {
  test('opens with a dark hero under the floating header', async ({page}) => {
    await page.goto('/en/about');
    await expect(page).toHaveTitle('About ELCA | ELCA Toronto');
    await expect(page.getByRole('heading', {level: 1, name: 'A Community Built on Mentorship'})).toBeVisible();
    const hero = page.locator('[data-cid="ABT-01"]');
    expect((await hero.boundingBox())?.y).toBe(0);
    await expect(hero.getByRole('img')).toHaveCount(2);
    await expect(hero.getByRole('link', {name: 'Get Involved'})).toHaveAttribute('href', '/en/get-involved/mentorship');
  });

  test('shows purpose with vision and mission cards', async ({page}) => {
    await page.goto('/en/about');
    const purpose = page.getByRole('region', {name: 'Why We Exist'});
    await expect(purpose.getByRole('heading', {level: 3})).toHaveText(['Vision', 'What We Talk About']);
  });

  test('lists the story and the team from the CMS', async ({page}) => {
    await page.goto('/en/about');
    const story = page.getByRole('region', {name: 'From a Small Circle to a Growing Community'});
    await expect(story.getByRole('listitem')).toHaveCount(6);
    await expect(story).toContainText('2019');

    const team = page.getByRole('region', {name: 'The People Behind ELCA'});
    await expect(team.getByRole('listitem')).toHaveCount(6);
    await expect(team.getByRole('heading', {level: 3}).first()).toBeVisible();
  });

  test('ends with the reports panel instead of the site-wide CTA', async ({page}) => {
    await page.goto('/en/about');
    const cta = page.getByRole('region', {name: 'ELCA’s Financial Reports'});
    await expect(cta.getByRole('link', {name: 'View Reports'})).toHaveAttribute('href', '/en/about/reports');
    await expect(cta.getByRole('link', {name: 'Donate'})).toHaveAttribute('href', '/en/get-involved/donate');
    await expect(page.locator('#prefooter')).toHaveCount(0);
    for (const removed of ['#impact', '#faq', '#mission-vision']) await expect(page.locator(removed)).toHaveCount(0);
  });

  test('is localized', async ({page}) => {
    await page.goto('/ko/about');
    await expect(page.getByRole('heading', {level: 1, name: '멘토십으로 이어진 커뮤니티'})).toBeVisible();
  });
});

test.describe('reports page', () => {
  test('switches between financial statements and annual reports', async ({page}) => {
    await page.goto('/en/about/reports');
    await expect(page.getByRole('heading', {level: 1, name: 'Reports & Transparency'})).toBeVisible();
    expect((await page.locator('[data-cid="RPT-01"]').boundingBox())?.y).toBe(0);
    const panel = page.getByRole('tabpanel');
    await expect(panel.getByRole('heading', {level: 3})).toHaveText(['2025 Financial Statements', '2024 Financial Statements']);

    await page.getByRole('tab', {name: 'Financial Statements'}).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', {name: 'Annual Reports'})).toHaveAttribute('aria-selected', 'true');
    await expect(panel.getByRole('heading', {level: 3})).toHaveText(['2025 Annual Report', '2024 Annual Report']);
  });

  test('marks sample files as unavailable', async ({page}) => {
    await page.goto('/en/about/reports');
    const buttons = page.getByRole('tabpanel').getByRole('button', {name: 'View PDF (Sample — file not available)'});
    await expect(buttons).toHaveCount(2);
    await expect(buttons.first()).toBeDisabled();
    await expect(page.getByRole('tabpanel').getByText('Sample', {exact: true})).toHaveCount(0);
  });
});
