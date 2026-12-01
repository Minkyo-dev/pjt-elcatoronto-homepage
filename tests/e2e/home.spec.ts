import {expect, test} from './fixtures';

test.describe('home — hero carousel', () => {
  test('has one h1 and shows the first slide', async ({page}) => {
    await page.goto('/en');
    await expect(page.locator('h1')).toHaveCount(1);
    const carousel = page.locator('[aria-roledescription="carousel"]');
    await expect(carousel.getByRole('heading', {name: 'Connecting You with People Who Inspire Growth'})).toBeVisible();
    await expect(carousel.getByRole('heading', {name: 'Your Experience Can Make a Difference'})).toBeHidden();
    await expect(carousel.getByRole('link', {name: 'Explore Mentorship'})).toHaveAttribute('href', '/en/get-involved/mentorship');
    await expect(carousel.getByRole('link', {name: 'Become a Mentee'})).toHaveAttribute('href', '/en/get-involved/mentorship#apply');
  });

  test('dot controls change slides; the event slide links to its detail page', async ({page}) => {
    await page.goto('/en');
    const carousel = page.locator('[aria-roledescription="carousel"]');
    await expect(carousel.getByRole('button', {name: 'Go to slide 1'})).toHaveAttribute('aria-current', 'true');
    await carousel.getByRole('button', {name: 'Go to slide 2'}).click();
    await expect(carousel.getByRole('heading', {name: 'Your Experience Can Make a Difference'})).toBeVisible();
    await expect(carousel.getByRole('link', {name: 'Become a Mentor'})).toHaveAttribute('href', '/en/get-involved/mentors#become-a-mentor');
    await carousel.getByRole('button', {name: 'Go to slide 3'}).click();
    await expect(carousel.getByRole('button', {name: 'Go to slide 3'})).toHaveAttribute('aria-current', 'true');
    await expect(carousel.getByRole('link', {name: 'View Event Details'})).toHaveAttribute(
      'href',
      '/en/events-news/winter-networking-night-2026',
    );
  });

  test('does not autoplay (the design has no pause control)', async ({page}) => {
    await page.clock.install();
    await page.goto('/en');
    const carousel = page.locator('[aria-roledescription="carousel"]');
    await carousel.getByRole('button', {name: 'Go to slide 2'}).click(); // only works once hydrated
    await carousel.getByRole('button', {name: 'Go to slide 1'}).click();
    await page.clock.fastForward(15000);
    await expect(carousel.getByRole('heading', {name: 'Connecting You with People Who Inspire Growth'})).toBeVisible();
  });

  test('slides under the floating header', async ({page}) => {
    await page.goto('/en');
    const header = await page.locator('[data-cid="GLB-01"]').boundingBox();
    const hero = await page.locator('[aria-roledescription="carousel"]').boundingBox();
    expect(hero?.y).toBe(0);
    expect(header?.y).toBe(16);
  });
});

test.describe('home — purpose, impact, mentorship program', () => {
  test('renders the purpose block and impact stats', async ({page}) => {
    await page.goto('/en');
    const purpose = page.getByRole('region', {name: 'Find Support for Your Next Step'});
    await expect(purpose.getByRole('img')).toHaveCount(1);
    const impact = page.getByRole('region', {name: 'Our Mentorship Community in Numbers'});
    await expect(impact.locator('dt')).toHaveCount(4);
    await expect(impact.locator('dd').filter({hasText: '~200'})).toBeVisible();
  });

  test('mentorship program shows three cards and links to the program', async ({page}) => {
    await page.goto('/en');
    const preview = page.getByRole('region', {name: 'Six Months of Mentorship, One Conversation at a Time'});
    await expect(preview.getByRole('heading', {level: 3})).toHaveCount(3);
    await expect(preview.getByRole('link', {name: 'Explore Mentorship'})).toHaveAttribute('href', '/en/get-involved/mentorship');
  });

  test('renders in Korean', async ({page}) => {
    await page.goto('/ko');
    await expect(page.getByRole('heading', {name: '성장을 이끌어 줄 사람들과 당신을 연결합니다'})).toBeVisible();
    await expect(page.getByRole('region', {name: '숫자로 보는 ELCA 멘토십 커뮤니티'})).toBeVisible();
  });

  test('sections the design removed are gone', async ({page}) => {
    await page.goto('/en');
    for (const id of ['featured-mentors', 'highlights']) await expect(page.locator(`#${id}`)).toHaveCount(0);
    await expect(page.locator('[data-cid="HOM-02"]')).toHaveCount(0);
  });
});

test.describe('home — testimonials, get involved, FAQ', () => {
  test('testimonials hide the scrollbar and move with side buttons', async ({page}) => {
    await page.goto('/en');
    const section = page.getByRole('region', {name: 'Hear from our Mentees'});
    const list = section.getByRole('list');
    await expect(list.getByRole('listitem')).toHaveCount(8);
    expect(await list.evaluate((el) => getComputedStyle(el).scrollbarWidth)).toBe('none');

    const previous = section.getByRole('button', {name: 'Previous'});
    const next = section.getByRole('button', {name: 'Next'});
    await expect(previous).toBeHidden(); // nothing to go back to at the start
    const listBox = (await list.boundingBox())!;
    const nextBox = (await next.boundingBox())!;
    expect(nextBox.x + nextBox.width).toBeGreaterThan(listBox.x + listBox.width - 10); // on the right edge

    await next.click();
    await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await expect(previous).toBeVisible();
    const prevBox = (await previous.boundingBox())!;
    expect(prevBox.x).toBeLessThan(listBox.x + 10); // on the left edge
    await previous.click();
    await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(previous).toBeHidden();
  });

  test('get-involved cards link to the three conversions', async ({page}) => {
    await page.goto('/en');
    const section = page.getByRole('region', {name: 'Find Your Place in the Community'});
    await expect(section.getByRole('link', {name: 'Become a Mentee'})).toHaveAttribute('href', '/en/get-involved/mentorship');
    await expect(section.getByRole('link', {name: 'Become a Mentor'})).toHaveAttribute('href', '/en/get-involved/mentors#become-a-mentor');
    await expect(section.getByRole('link', {name: 'Donate'})).toHaveAttribute('href', '/en/get-involved/donate');
  });

  test('FAQ is an accordion', async ({page}) => {
    await page.goto('/en');
    const section = page.getByRole('region', {name: 'Frequently Asked Questions'});
    const items = section.locator('details');
    await expect(items).toHaveCount(5);
    await items.first().locator('summary').click();
    await expect(items.first()).toHaveAttribute('open', '');
    await expect(items.first()).toContainText('Greater Toronto Area');
  });
});
