import {defineQuery} from 'next-sanity';

// Localized fields are projected to `{en, ko}` so Sanity's `_type` key never reaches `isLocalized()`;
// sanityFetch() then turns them into `Localized` values (see normalize()).

export const MENTORS_QUERY = defineQuery(`*[_type == "mentor" && (defined(name.en) || defined(name.ko))] | order(coalesce(order, 999999) asc, coalesce(name.en, name.ko) asc) {
  _id,
  _type,
  "slug": coalesce(slug.current, _id),
  name{en, ko},
  jobTitle{en, ko},
  company{en, ko},
  location{en, ko},
  cohort,
  cohortRole{en, ko},
  bio{en, ko},
  "expertise": {
    "en": expertise[]->{"v": coalesce(name.en, name.ko)}.v,
    "ko": expertise[]->{"v": coalesce(name.ko, name.en)}.v
  },
  linkedinUrl,
  featured,
  "order": coalesce(order, 999999),
  testimonial{en, ko},
  isSample,
  needsReview
}`);

export const MENTEES_WITH_TESTIMONIAL_QUERY = defineQuery(`*[_type == "mentee" && (defined(testimonial.en) || defined(testimonial.ko))] | order(order asc) {
  _id,
  name{en, ko},
  cohort,
  context{en, ko},
  testimonial{en, ko},
  "order": coalesce(order, 0),
  isSample,
  needsReview
}`);

// ── Shared projections ──────────────────────────────────────────────────────
// Images and files are projected to ImageAsset / FileAsset (types/common.ts).
const IMAGE = `{"url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, alt{en, ko}, credit}`;
const PLAIN_IMAGE = `{"url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height}`;
const FLAGS = `isSample, needsReview`;

// ── Events & News ──────────────────────────────────────────────────────────

export const EVENTS_QUERY = defineQuery(`*[_type == "event" && defined(slug.current) && defined(startsAt) && defined(endsAt) && defined(coverImage.asset)] {
  _id,
  _type,
  "slug": slug.current,
  kind,
  title{en, ko},
  summary{en, ko},
  body{en, ko},
  startsAt,
  endsAt,
  location{mode, label{en, ko}},
  audience{en, ko},
  capacity,
  agenda[]{time, item{en, ko}},
  "coverImage": coverImage${IMAGE},
  "gallery": gallery[defined(asset)]${IMAGE},
  featured,
  ${FLAGS}
}`);

export const POSTS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current) && defined(publishedAt) && defined(coverImage.asset)] | order(publishedAt desc) {
  _id,
  _type,
  "slug": slug.current,
  kind,
  title{en, ko},
  excerpt{en, ko},
  body{en, ko},
  publishedAt,
  author{en, ko},
  "coverImage": coverImage${IMAGE},
  featured,
  ${FLAGS}
}`);

// ── Mentoring ──────────────────────────────────────────────────────────────

export const NEXT_COHORT_QUERY = defineQuery(`*[_id == "nextCohort"][0]{label{en, ko}, deadline{en, ko}, ${FLAGS}}`);

// ── About ELCA ─────────────────────────────────────────────────────────────

export const STATS_QUERY = defineQuery(`*[_type == "stat" && group == $group] | order(coalesce(order, 999999) asc, _createdAt asc) {
  _id,
  _type,
  group,
  value{en, ko},
  label{en, ko},
  description{en, ko},
  "order": coalesce(order, 999999),
  ${FLAGS}
}`);

export const HISTORY_QUERY = defineQuery(`*[_type == "timelineEntry" && defined(year)] | order(year asc, coalesce(order, 999999) asc, _createdAt asc) {
  _id,
  _type,
  "group": "history",
  year,
  title{en, ko},
  body{en, ko},
  "order": coalesce(order, 999999),
  ${FLAGS}
}`);

export const TEAM_QUERY = defineQuery(`*[_type == "teamMember"] | order(coalesce(order, 999999) asc, _createdAt asc) {
  _id,
  _type,
  name{en, ko},
  title{en, ko},
  affiliation{en, ko},
  bio{en, ko},
  "photo": photo${PLAIN_IMAGE},
  "order": coalesce(order, 999999),
  ${FLAGS}
}`);

export const REPORTS_QUERY = defineQuery(`*[_type == "report" && defined(year)] | order(year desc, kind asc) {
  _id,
  _type,
  kind,
  year,
  title{en, ko},
  summary{en, ko},
  "file": file{"url": asset->url, "sizeBytes": asset->size, "mimeType": asset->mimeType},
  ${FLAGS}
}`);

export const SPONSORS_QUERY = defineQuery(`*[_type == "sponsor" && defined(name)] | order(coalesce(order, 999999) asc, name asc) {
  _id,
  _type,
  name,
  url,
  "logo": logo${PLAIN_IMAGE},
  "order": coalesce(order, 999999),
  ${FLAGS}
}`);
