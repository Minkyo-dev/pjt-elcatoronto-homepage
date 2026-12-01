import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {
  EVENTS_QUERY,
  HISTORY_QUERY,
  NEXT_COHORT_QUERY,
  POSTS_QUERY,
  REPORTS_QUERY,
  SPONSORS_QUERY,
  STATS_QUERY,
  TEAM_QUERY,
} from '@/lib/sanity/queries';

// Exercises the Sanity branch of the repository (unit tests otherwise run with ELCA_CONTENT_SOURCE=mock).
// Fixtures have the shape GROQ returns: nulls for missing fields, UTC datetimes.

vi.mock('next/cache', () => ({cacheLife: () => {}, cacheTag: () => {}}));

const results = new Map<string, unknown>();
const calls: {query: string; params: unknown}[] = [];
vi.mock('@/lib/sanity/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/sanity/client')>();
  return {
    ...actual,
    sanityFetch: async (query: string, params: unknown) => {
      calls.push({query, params});
      return actual.normalize(results.get(query) ?? []);
    },
  };
});

const image = (id: string, alt: unknown = null) => ({
  url: `https://cdn.sanity.io/images/p/d/${id}-800x600.jpg`,
  width: 800,
  height: 600,
  alt,
  credit: null,
});
const block = (text: string) => [
  {_type: 'block', _key: 'k', style: 'normal', markDefs: [], children: [{_type: 'span', _key: 's', text, marks: []}]},
];

beforeEach(() => {
  vi.stubEnv('ELCA_CONTENT_SOURCE', 'sanity');
  results.clear();
  calls.length = 0;
});
afterEach(() => vi.unstubAllEnvs());

describe('events and posts from Sanity', () => {
  beforeEach(() => {
    results.set(EVENTS_QUERY, [
      {
        _id: 'e1', _type: 'event', slug: 'winter-night', kind: 'event',
        title: {en: 'Winter Night', ko: '윈터 나이트'}, summary: {en: 'Summary', ko: null},
        body: {en: block('Body'), ko: null},
        startsAt: '2027-01-01T01:00:00.000Z', endsAt: '2027-01-01T03:00:00.000Z',
        location: {mode: 'in-person', label: {en: 'Toronto', ko: '토론토'}},
        audience: null, capacity: null, agenda: null,
        coverImage: image('cover'), gallery: null, featured: true, isSample: null, needsReview: null,
      },
    ]);
    results.set(POSTS_QUERY, [
      {
        _id: 'p1', _type: 'post', slug: 'hello', kind: 'news',
        title: {en: null, ko: '안녕하세요'}, excerpt: {en: 'Excerpt', ko: null}, body: {en: null, ko: block('본문')},
        publishedAt: '2026-08-20T13:00:00Z', author: null,
        coverImage: image('post', {en: 'Two people talking', ko: null}), featured: null, isSample: null, needsReview: null,
      },
    ]);
  });

  it('converts UTC datetimes to Toronto local time, so the timeline year is local', async () => {
    const {getEvents, getEventTimeline} = await import('@/lib/content/events');
    const [event] = await getEvents({locale: 'en', now: '2026-12-01T12:00:00-05:00'});
    expect(event.startsAt).toBe('2026-12-31T20:00:00-05:00');
    expect(event.status).toBe('upcoming');
    expect((await getEventTimeline('en', '2026-12-01T12:00:00-05:00')).map((year) => year.year)).toEqual([2026]);
  });

  it('falls back to the title for missing alt text and to the other language for blank fields', async () => {
    const {getEvents} = await import('@/lib/content/events');
    const {getPosts} = await import('@/lib/content/posts');
    const [event] = await getEvents({locale: 'ko', now: '2026-12-01T12:00:00-05:00'});
    expect(event.coverImage.alt).toBe('윈터 나이트');
    expect(event.summary).toBe('Summary');

    const [post] = await getPosts({locale: 'en'});
    expect(post.title).toBe('안녕하세요');
    expect(post.coverImage.alt).toBe('Two people talking');
    expect(post.body[0].children).toEqual([expect.objectContaining({text: '본문'})]);
    expect(post.publishedAt).toBe('2026-08-20T09:00:00-04:00');
  });

  it('finds Sanity events and posts by slug and lists their slugs', async () => {
    const {getAllContentSlugs, getContentBySlug} = await import('@/lib/content/content');
    expect(await getAllContentSlugs()).toEqual(['winter-night', 'hello']);
    expect(await getContentBySlug('en', 'hello')).toMatchObject({type: 'post', slug: 'hello'});
    expect(await getContentBySlug('en', 'missing')).toBeNull();
  });
});

describe('mentorship page next cohort', () => {
  it('uses the Sanity singleton and hides a blank deadline', async () => {
    results.set(NEXT_COHORT_QUERY, {label: {en: 'Cohort 15', ko: '15기'}, deadline: null, isSample: false, needsReview: null});
    const {getMentorshipPage} = await import('@/lib/content/pages');
    const page = await getMentorshipPage('ko');
    expect(page.apply.nextCohort).toBe('15기');
    expect(page.apply.deadline).toBe('');
    expect(page.apply.isSample).toBe(false);
  });

  it('keeps the page copy until the singleton is published', async () => {
    results.set(NEXT_COHORT_QUERY, null);
    const {getMentorshipPage} = await import('@/lib/content/pages');
    expect((await getMentorshipPage('en')).apply.nextCohort).toBe('Cohort 14 · Starts February 2027');
  });
});

describe('about content from Sanity', () => {
  it('queries stats by group', async () => {
    results.set(STATS_QUERY, [{_id: 's1', _type: 'stat', group: 'home', value: {en: '12', ko: null}, label: {en: 'Cohorts', ko: '기수'}, description: null, order: 1}]);
    const {getStats} = await import('@/lib/content/stats');
    expect(await getStats('ko', 'home')).toEqual([expect.objectContaining({value: '12', label: '기수'})]);
    expect(calls.find((call) => call.query === STATS_QUERY)?.params).toEqual({group: 'home'});
  });

  it('maps team photos, sponsor logos, history, and report files', async () => {
    results.set(TEAM_QUERY, [
      {_id: 't1', _type: 'teamMember', name: {en: 'Eunji Park', ko: '박은지'}, title: {en: 'President', ko: '회장'}, affiliation: {en: 'OTI Lumionics', ko: null}, bio: null, photo: {url: 'https://cdn.sanity.io/x.jpg', width: 400, height: 400}, order: 1},
      {_id: 't2', _type: 'teamMember', name: {en: 'No Photo', ko: null}, title: {en: 'Lead', ko: null}, affiliation: null, bio: null, photo: {url: null, width: null, height: null}, order: 2},
    ]);
    results.set(SPONSORS_QUERY, [{_id: 'sp1', _type: 'sponsor', name: 'Cedar Trust', url: null, logo: {url: 'https://cdn.sanity.io/l.png', width: 300, height: 100}, order: 1}]);
    results.set(HISTORY_QUERY, [{_id: 'h1', _type: 'timelineEntry', group: 'history', year: 2019, title: {en: 'Founded', ko: '설립'}, body: null, order: 999999}]);
    results.set(REPORTS_QUERY, [{_id: 'r1', _type: 'report', kind: 'financial', year: 2025, title: {en: '2025', ko: null}, summary: null, file: {url: null, sizeBytes: null, mimeType: null}}]);

    const [{getTeamMembers}, {getSponsors}, {getHistory}, {getReports}] = await Promise.all([
      import('@/lib/content/team'),
      import('@/lib/content/sponsors'),
      import('@/lib/content/timeline'),
      import('@/lib/content/reports'),
    ]);
    const team = await getTeamMembers('ko');
    expect(team[0].photo).toEqual({url: 'https://cdn.sanity.io/x.jpg', width: 400, height: 400, alt: ''});
    expect(team[0].affiliation).toBe('OTI Lumionics');
    expect(team[1].photo).toBeUndefined();
    expect(team[1].affiliation).toBeUndefined();
    expect((await getSponsors('en'))[0].logo?.alt).toBe('Cedar Trust');
    expect((await getHistory('ko'))[0]).toMatchObject({year: 2019, title: '설립'});
    expect((await getReports('en'))[0].file).toBeUndefined();
  });
});
