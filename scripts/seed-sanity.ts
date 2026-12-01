/**
 * Copies sample content from data/mock into Sanity, one group at a time.
 *
 *   npx sanity login                                                  # once
 *   npx sanity exec scripts/seed-sanity.ts --with-user-token -- events posts
 *   npx sanity exec scripts/seed-sanity.ts --with-user-token -- all
 *
 * Groups: mentors, mentees, events, posts, nextCohort, stats, sponsors, history, team, reports (or "all").
 * Run without groups to see this list. Nothing is written unless at least one group is named.
 *
 * Seeded documents get fixed IDs and are replaced on every run, so Studio edits to *those* documents
 * are overwritten, and retired seeded IDs (see RETIRED) are deleted. Documents created in the Studio
 * are never touched. Existing expertise tags are reused by English name instead of being duplicated.
 * Sample photos (Unsplash URLs, or design images under public/) are uploaded once.
 */
import {readFile} from 'node:fs/promises';
import {basename, join} from 'node:path';
import {getCliClient} from 'sanity/cli';
import {events} from '../data/mock/events';
import {mentors} from '../data/mock/mentors';
import {mentorshipPage} from '../data/mock/pages/mentorship';
import {posts} from '../data/mock/posts';
import {reports} from '../data/mock/reports';
import {sponsors} from '../data/mock/sponsors';
import {stats} from '../data/mock/stats';
import {team} from '../data/mock/team';
import {testimonials} from '../data/mock/testimonials';
import {history} from '../data/mock/timeline';
import type {ImageAsset} from '../types/common';

const GROUPS = ['mentors', 'mentees', 'events', 'posts', 'nextCohort', 'stats', 'sponsors', 'history', 'team', 'reports'] as const;
type Group = (typeof GROUPS)[number];

// Mentor-authored quotes in the mock data → the mentor they belong to.
const MENTOR_QUOTES: Record<string, string> = {
  'testimonial.6': 'sora-lee',
  'testimonial.7': 'daniel-park',
  'testimonial.8': 'taeyoung-moon',
};

type Doc = {_id: string; _type: string; [key: string]: unknown};

/**
 * Seeded documents whose sample no longer exists in data/mock. They are deleted when their group runs,
 * so the Studio does not keep showing them. Studio-created documents are never listed here.
 */
const RETIRED: Partial<Record<Group, string[]>> = {
  // About design 2026 (D37): the timeline moved from 2022/2025 to 2021/2024, and About lost its stats.
  history: ['history-2022', 'history-2025'],
  stats: ['stat-about-cohorts', 'stat-about-mentees', 'stat-about-events', 'stat-about-scholarships'],
};
type Client = ReturnType<typeof getCliClient>;

// IDs must not contain dots: Sanity treats dotted IDs as non-public paths.
const toId = (value: string) => value.replace(/\./g, '-');
const slugify = (value: string) =>
  value.normalize('NFKD').replace(/[^\w\s-]/g, '').trim().toLowerCase().replace(/[\s_]+/g, '-');
const slug = (current: string) => ({_type: 'slug', current});
const utc = (iso: string) => new Date(iso).toISOString();

/** Uploads each distinct image URL once (Sanity also dedupes identical files) and returns an image field. */
function imageUploader(client: Client) {
  const cache = new Map<string, Promise<string>>();
  const upload = (url: string) => {
    if (!cache.has(url)) {
      cache.set(
        url,
        (async () => {
          // Design-file images live in public/ and are referenced by site path ('/images/about/…').
          if (url.startsWith('/')) {
            const asset = await client.assets.upload('image', await readFile(join(process.cwd(), 'public', url)), {
              filename: basename(url),
            });
            return asset._id;
          }
          const response = await fetch(url);
          if (!response.ok) throw new Error(`Download failed (${response.status}): ${url}`);
          const filename = `${new URL(url).pathname.split('/').pop() ?? 'image'}.jpg`;
          const asset = await client.assets.upload('image', Buffer.from(await response.arrayBuffer()), {filename});
          return asset._id;
        })(),
      );
    }
    return cache.get(url)!;
  };
  return async (image: ImageAsset, key?: string) => ({
    _type: 'localizedImage',
    ...(key ? {_key: key} : {}),
    asset: {_type: 'reference', _ref: await upload(image.url)},
    alt: image.alt,
    credit: image.credit,
  });
}

async function buildDocs(group: Group, client: Client, image: ReturnType<typeof imageUploader>): Promise<Doc[]> {
  switch (group) {
    case 'mentors': {
      const quotes = new Map(
        testimonials
          .filter((item) => item.authorType === 'mentor')
          .map((item) => {
            const mentorSlug = MENTOR_QUOTES[item._id];
            if (!mentorSlug) throw new Error(`No mentor mapped for ${item._id}`);
            return [mentorSlug, item.quote] as const;
          }),
      );

      // Reuse expertise tags that already exist (matched by English name), create the rest.
      const existing = await client.fetch<{_id: string; en?: string}[]>(`*[_type == "expertise"]{_id, "en": name.en}`);
      const tagIds = new Map(existing.filter((tag) => tag.en).map((tag) => [tag.en!.trim().toLowerCase(), tag._id]));
      const newTags: Doc[] = [];
      const tagId = (en: string, ko?: string) => {
        const key = en.trim().toLowerCase();
        if (!tagIds.has(key)) {
          const _id = `expertise-${slugify(en)}`;
          tagIds.set(key, _id);
          newTags.push({_id, _type: 'expertise', name: {en, ko}});
        }
        return tagIds.get(key)!;
      };

      const mentorDocs = mentors.map((doc) => ({
        _id: `mentor-${doc.slug}`,
        _type: 'mentor',
        slug: slug(doc.slug),
        name: doc.name,
        jobTitle: doc.jobTitle,
        company: doc.company,
        location: doc.location,
        cohort: doc.cohort,
        cohortRole: doc.cohortRole,
        bio: doc.bio,
        expertise: doc.expertise?.en.map((en, index) => {
          const _ref = tagId(en, doc.expertise?.ko?.[index]);
          return {_type: 'reference', _ref, _key: _ref};
        }),
        linkedinUrl: doc.linkedinUrl,
        featured: doc.featured ?? false,
        order: doc.order,
        testimonial: quotes.get(doc.slug),
        isSample: doc.isSample,
        needsReview: doc.needsReview,
      }));
      return [...newTags, ...mentorDocs];
    }

    case 'mentees':
      return testimonials
        .filter((item) => item.authorType === 'mentee')
        .map((item, index) => ({
          _id: `mentee-${index + 1}`,
          _type: 'mentee',
          name: item.name,
          cohort: item.cohort,
          context: item.context,
          testimonial: item.quote,
          order: index + 1,
          isSample: item.isSample,
          needsReview: item.needsReview,
        }));

    case 'events':
      return Promise.all(
        events.map(async (doc) => ({
          _id: toId(doc._id),
          _type: 'event',
          slug: slug(doc.slug),
          kind: doc.kind,
          title: doc.title,
          summary: doc.summary,
          body: doc.body,
          startsAt: utc(doc.startsAt),
          endsAt: utc(doc.endsAt),
          location: doc.location,
          audience: doc.audience,
          capacity: doc.capacity,
          agenda: doc.agenda?.map((item, index) => ({_type: 'agendaItem', _key: `a${index}`, ...item})),
          coverImage: await image(doc.coverImage),
          gallery: doc.gallery ? await Promise.all(doc.gallery.map((item, index) => image(item, `g${index}`))) : undefined,
          featured: doc.featured ?? false,
          isSample: doc.isSample,
          needsReview: doc.needsReview,
        })),
      );

    case 'posts':
      return Promise.all(
        posts.map(async (doc) => ({
          _id: toId(doc._id),
          _type: 'post',
          slug: slug(doc.slug),
          kind: doc.kind,
          title: doc.title,
          excerpt: doc.excerpt,
          body: doc.body,
          publishedAt: utc(doc.publishedAt),
          author: doc.author,
          coverImage: await image(doc.coverImage),
          featured: doc.featured ?? false,
          isSample: doc.isSample,
          needsReview: doc.needsReview,
        })),
      );

    case 'nextCohort': {
      const {apply} = mentorshipPage;
      return [
        {
          _id: 'nextCohort',
          _type: 'nextCohort',
          label: apply.nextCohort,
          deadline: apply.deadline,
          isSample: apply.isSample,
          needsReview: apply.needsReview,
        },
      ];
    }

    case 'stats':
      return stats.map(({_id, ...doc}) => ({...doc, _id: toId(_id)}));

    case 'sponsors':
      return sponsors.map(({_id, ...doc}) => ({...doc, _id: toId(_id)}));

    case 'history':
      // `group` is implied by the document type in Sanity.
      return history.map(({_id, _type, year, title, body, order, isSample, needsReview}) => ({
        _id: toId(_id), _type, year, title, body, order, isSample, needsReview,
      }));

    case 'team':
      // `photo` is a plain image field on teamMember (no localized alt): the card shows the name.
      return Promise.all(
        team.map(async ({_id, photo, ...doc}) => ({
          ...doc,
          _id: toId(_id),
          photo: photo ? {_type: 'image', asset: (await image(photo)).asset} : undefined,
        })),
      );

    case 'reports':
      // Mock reports have no PDF; upload files in the Studio.
      return reports.map(({_id, _type, kind, year, title, summary, isSample, needsReview}) => ({
        _id: toId(_id), _type, kind, year, title, summary, isSample, needsReview,
      }));
  }
}

/** Removes `undefined` so the documents contain only fields that have values. */
function clean<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function main() {
  const args = process.argv.slice(2).filter((arg) => !arg.startsWith('-'));
  const groups: Group[] = args.includes('all') ? [...GROUPS] : GROUPS.filter((group) => args.includes(group));
  const unknown = args.filter((arg) => arg !== 'all' && !GROUPS.includes(arg as Group));
  if (groups.length === 0 || unknown.length > 0) {
    if (unknown.length > 0) console.error(`Unknown group(s): ${unknown.join(', ')}`);
    console.log(`Usage: npx sanity exec scripts/seed-sanity.ts --with-user-token -- <${GROUPS.join('|')}|all> …`);
    process.exit(unknown.length > 0 ? 1 : 0);
  }

  const client = getCliClient({apiVersion: '2025-02-19'});
  const image = imageUploader(client);
  const tx = client.transaction();
  const counts: string[] = [];
  for (const group of groups) {
    const docs = await buildDocs(group, client, image);
    for (const doc of docs) tx.createOrReplace(clean(doc));
    const retired = RETIRED[group] ?? [];
    for (const id of retired) tx.delete(id);
    counts.push(`${group}: ${docs.length}${retired.length > 0 ? ` (−${retired.length} retired)` : ''}`);
  }
  await tx.commit();
  console.log(`Seeded into "${client.config().dataset}" — ${counts.join(', ')}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
