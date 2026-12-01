import {expect, test} from './fixtures';

test.describe('mentors page', () => {
  test('hero and closing row both send mentors to the contact form with the topic set', async ({page}) => {
    await page.goto('/en/get-involved/mentors');
    await expect(page.getByRole('heading', {level: 1, name: 'Meet Your ELCA Mentors'})).toBeVisible();
    const hero = page.locator('[data-cid="MTR-01"]');
    expect((await hero.boundingBox())?.y).toBe(0);
    await expect(hero.getByRole('img')).toHaveCount(1);
    await expect(hero.getByRole('link', {name: 'Become a Mentor'})).toHaveAttribute('href', '/en/contact?topic=mentor');
    const cta = page.locator('#become-a-mentor');
    await expect(cta.getByRole('link', {name: 'Become a Mentor'})).toHaveAttribute('href', '/en/contact?topic=mentor');
  });

  test('has no featured section and no site-wide CTA panel', async ({page}) => {
    await page.goto('/en/get-involved/mentors');
    await expect(page.locator('[data-cid="MTR-02"]')).toHaveCount(0);
    await expect(page.locator('#prefooter')).toHaveCount(0);
  });

  test('directory pages through 18 mentors six at a time', async ({page}) => {
    await page.goto('/en/get-involved/mentors');
    const directory = page.getByRole('region', {name: 'All Mentors'});
    await expect(directory.getByRole('status')).toHaveText('Showing 6 of 18 mentors');
    await expect(directory.getByRole('article')).toHaveCount(6);
    await expect(directory.getByRole('img')).toHaveCount(0);
    await directory.getByRole('button', {name: 'Load more'}).click();
    await expect(directory.getByRole('article')).toHaveCount(12);
    await expect(directory.getByRole('status')).toHaveText('Showing 12 of 18 mentors');
    await expect(directory.getByRole('article').nth(6).getByRole('button')).toBeFocused();
    await directory.getByRole('button', {name: 'Load more'}).click();
    await expect(directory.getByRole('article')).toHaveCount(18);
    await expect(directory.getByRole('button', {name: 'Load more'})).toHaveCount(0);
  });

  test('cards show the company and job chip and what the mentor helps with', async ({page}) => {
    await page.goto('/en/get-involved/mentors');
    const card = page.getByRole('article').filter({hasText: 'Daniel Park'});
    await expect(card).toContainText('Maplestack Labs, Software Engineer');
    await expect(card).toContainText('Mentoring: Backend development · Technical interviews · Co-op search');
  });

  test('search matches English and Korean names and handles no results', async ({page}) => {
    await page.goto('/en/get-involved/mentors');
    const directory = page.getByRole('region', {name: 'All Mentors'});
    const search = directory.getByRole('searchbox', {name: 'Search mentors by name'});

    await search.fill('kim');
    await expect(directory.getByRole('status')).toHaveText('Showing 1 of 1 mentor');
    await expect(directory.getByRole('heading', {level: 3, name: 'Jiwon Kim'})).toBeVisible();

    await search.fill('김 지원');
    await expect(directory.getByRole('status')).toHaveText('Showing 1 of 1 mentor');

    await search.fill('zzz');
    await expect(directory.getByText('No mentors match your search')).toBeVisible();
    await directory.getByRole('button', {name: 'Clear search'}).click();
    await expect(search).toHaveValue('');
    await expect(search).toBeFocused();
    await expect(directory.getByRole('status')).toHaveText('Showing 6 of 18 mentors');
  });

  test('the mentor name opens the profile dialog', async ({page}) => {
    await page.goto('/en/get-involved/mentors');
    const directory = page.getByRole('region', {name: 'All Mentors'});
    await directory.getByRole('searchbox').fill('Taeyoung');
    await directory.getByRole('button', {name: 'View profile: Taeyoung Moon'}).click();
    const dialog = page.getByRole('dialog', {name: 'Taeyoung Moon'});
    await expect(dialog).toContainText('Department of Mechanical and Industrial Engineering');
    await expect(dialog).toContainText('Cohort 9 Mentee → Junior Mentor');
  });

  test('Korean page finds mentors by their English name', async ({page}) => {
    await page.goto('/ko/get-involved/mentors');
    const directory = page.getByRole('region', {name: '전체 멘토'});
    await directory.getByRole('searchbox').fill('Jiwon');
    await expect(directory.getByRole('heading', {level: 3, name: '김지원'})).toBeVisible();
    await expect(directory.getByRole('status')).toHaveText('멘토 1명 중 1명 표시');
  });
});
