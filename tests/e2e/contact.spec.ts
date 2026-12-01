import {expect, test} from './fixtures';

test.describe('contact page', () => {
  test('opens with a dark hero, then the form, then ways to reach us', async ({page}) => {
    await page.goto('/en/contact');
    await expect(page.getByRole('heading', {level: 1, name: 'Let’s Start a Conversation'})).toBeVisible();
    const hero = page.locator('[data-cid="CON-01"]');
    expect((await hero.boundingBox())?.y).toBe(0);
    await expect(hero.getByRole('img')).toHaveCount(1);
    const formTop = (await page.locator('#contact-form').boundingBox())?.y ?? 0;
    const infoTop = (await page.locator('#contact-info').boundingBox())?.y ?? 0;
    expect(formTop).toBeLessThan(infoTop);

    const info = page.getByRole('region', {name: 'Ways to Reach Us'});
    await expect(info.getByRole('link', {name: 'info@elcatoronto.com'})).toHaveAttribute('href', 'mailto:info@elcatoronto.com');
    await expect(info.getByRole('link', {name: /ELCA on Facebook/})).toHaveAttribute('target', '_blank');
    for (const cid of ['CON-04', 'CON-05']) await expect(page.locator(`[data-cid="${cid}"]`)).toHaveCount(0);
  });

  test('pre-selects the reason from ?topic=mentor', async ({page}) => {
    await page.goto('/en/contact?topic=mentor');
    await expect(page.getByLabel(/^Reason for Inquiry/)).toHaveValue('mentor');
  });

  test('ignores unknown or malicious topics', async ({page}) => {
    for (const topic of ['MENTOR', 'unknown', '%3Cscript%3Ealert(1)%3C%2Fscript%3E']) {
      // Prove the client parses the query at all (the SSR value is always '').
      await page.goto('/en/contact?topic=mentor');
      await expect(page.getByLabel(/^Reason for Inquiry/)).toHaveValue('mentor');

      await page.goto(`/en/contact?topic=${topic}`);
      // An interaction that needs React proves hydration has happened.
      const form = page.locator('#contact-form');
      await form.getByRole('button', {name: 'Send Message'}).click();
      await expect(form.getByText('This field is required.')).toHaveCount(4);
      await expect(form.getByLabel(/^Reason for Inquiry/)).toHaveValue('');
    }
  });

  test('validates (trimming whitespace), keeps the phone optional, and handles a double submit', async ({page}) => {
    await page.goto('/en/contact');
    const form = page.locator('#contact-form');
    const send = form.getByRole('button', {name: 'Send Message'});

    await form.getByLabel(/^Your Name/).fill('   ');
    await send.click();
    await expect(form.getByText('This field is required.')).toHaveCount(4);
    await expect(form.getByLabel(/^Your Name/)).toBeFocused();

    await form.getByLabel(/^Your Name/).fill('Jiwon Kim');
    await form.getByLabel(/^Your Email/).fill('jiwon@example.com');
    await form.getByLabel(/^Reason for Inquiry/).selectOption('partnership');
    await form.getByLabel(/^Message/).fill('We would like to host a workshop.');
    await expect(form.getByText('33 / 2000')).toBeVisible();
    await send.dblclick();
    await expect(form.getByText('Demo — nothing was sent. Your input passed validation.')).toBeVisible();
    await expect(form.getByText('This field is required.')).toHaveCount(0);
    await expect(form.getByLabel(/^Your Name/)).toHaveValue('');
  });

  test('Korean labels resolve with ?topic=mentor', async ({page}) => {
    await page.goto('/ko/contact?topic=mentor');
    await expect(page.getByLabel(/^문의 유형/)).toHaveValue('mentor');
  });
});
