import {expect, test} from './fixtures';

test.describe('mentorship page', () => {
  test('opens with a dark hero whose CTA jumps to #apply', async ({page}) => {
    await page.goto('/en/get-involved/mentorship');
    await expect(page.getByRole('heading', {level: 1, name: 'Mentorship That Meets You Where You Are'})).toBeVisible();
    const hero = page.locator('[data-cid="MSP-01"]');
    expect((await hero.boundingBox())?.y).toBe(0);
    await expect(hero.getByRole('img')).toHaveCount(1);
    await page.getByRole('link', {name: 'Apply for Mentorship'}).click();
    await expect(page).toHaveURL(/#apply$/);
    await expect(page.getByRole('region', {name: 'Apply for the Next Cohort'})).toBeInViewport();
  });

  test('shows the offer, eligibility, six-step process, details, and stories', async ({page}) => {
    await page.goto('/en/get-involved/mentorship');
    await expect(page.getByRole('region', {name: 'What We Offer'}).getByRole('heading', {level: 3})).toHaveCount(4);
    await expect(page.getByRole('region', {name: 'Is This Program for You?'}).getByRole('listitem')).toHaveCount(4);
    const steps = page.getByRole('region', {name: 'From Application to Graduation'}).getByRole('listitem');
    await expect(steps).toHaveCount(6);
    await expect(steps.first()).toContainText('Open for 2–3 weeks');
    await expect(page.getByRole('region', {name: 'At a Glance'})).toContainText('Free for mentees');
    await expect(page.getByRole('region', {name: 'Mentees Who Took the First Step'}).locator('figure')).toHaveCount(3);
  });

  test('lists the next cohort and deadline beside the apply button', async ({page}) => {
    await page.goto('/en/get-involved/mentorship');
    const apply = page.getByRole('region', {name: 'Apply for the Next Cohort'});
    await expect(apply.getByRole('definition')).toHaveText(['Cohort 14 · Starts February 2027', 'January 24, 2027']);
  });

  test('drops the sections the design no longer has', async ({page}) => {
    await page.goto('/en/get-involved/mentorship');
    for (const cid of ['MSP-03', 'MSP-07', 'MSP-10']) await expect(page.locator(`[data-cid="${cid}"]`)).toHaveCount(0);
  });

  test('the application dialog validates and ends in a demo notice', async ({page}) => {
    await page.goto('/en/get-involved/mentorship');
    await page.getByRole('button', {name: 'Apply Now'}).click();
    const dialog = page.getByRole('dialog', {name: 'Mentee application (Demo)'});
    await expect(dialog).toBeVisible();

    await dialog.getByRole('button', {name: 'Submit'}).click();
    await expect(dialog.getByText('This field is required.')).toHaveCount(4);
    await expect(dialog.getByLabel(/Full name/)).toBeFocused();
    const interests = dialog.getByRole('group', {name: /Areas of interest/});
    const describedBy = await interests.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    await expect(dialog.locator(`[id="${describedBy}"]`)).toHaveText('This field is required.');

    await dialog.getByLabel(/Full name/).fill('Jiwon Kim');
    await dialog.getByLabel(/^Email/).fill('jiwon@example.com');
    await dialog.getByLabel(/School and grade/).fill('Grade 11');
    await dialog.getByLabel('Technology').check();
    await dialog.getByRole('button', {name: 'Submit'}).click();
    await expect(dialog.getByText('Demo — nothing was sent. Your input passed validation.')).toBeVisible();
  });
});
