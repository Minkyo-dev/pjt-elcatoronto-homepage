import 'server-only';
import {createClient, type QueryParams} from 'next-sanity';

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'awp2kac0';
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';

const token = process.env.SANITY_API_READ_TOKEN;
const isBuild = process.env.NEXT_PHASE === 'phase-production-build';

const client = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: '2025-02-19',
  // The API CDN can briefly serve responses from before the latest publish, so `next build` reads the live
  // API (Sanity's advice for static generation). Runtime refreshes (≤ 1/min per query) stay on the CDN,
  // which has the larger request quota. The CDN only serves public datasets: with a token, always use the API.
  useCdn: !token && !isBuild,
  token,
  perspective: 'published',
});

function isBlank(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

/** A projected `{en, ko}` object (the only objects whose keys are a subset of en/ko). */
function isLocaleObject(value: object): value is {en?: unknown; ko?: unknown} {
  return Object.keys(value).every((key) => key === 'en' || key === 'ko');
}

/**
 * Maps GROQ results onto the mock-data shape:
 * - `null` (GROQ's "missing") is dropped, so optional fields come back `undefined`;
 * - an object with no remaining fields, or a localized field with both languages blank, becomes `undefined`;
 * - a blank `en` takes the `ko` value, because `Localized` requires `en` (and `localize()` falls back to it).
 */
export function normalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalize).filter((item) => item !== null && item !== undefined);
  if (value === null || typeof value !== 'object') return value;

  const entries = Object.entries(value)
    .filter(([, child]) => child !== null)
    .map(([key, child]) => [key, normalize(child)] as const)
    .filter(([, child]) => child !== undefined);
  // Every field missing (e.g. a file field with no upload: `{url: null, …}`) means the object is missing.
  if (entries.length === 0) return undefined;
  const result: Record<string, unknown> = Object.fromEntries(entries);

  if (isLocaleObject(value)) {
    if (isBlank(result.en) && isBlank(result.ko)) return undefined;
    if (isBlank(result.en)) result.en = result.ko;
  }
  return result;
}

/**
 * Call inside a `'use cache'` function with `cacheLife()`/`cacheTag()` — that is the only cache layer.
 * `no-store` keeps Next's fetch data cache out of it: otherwise responses are also stored there with the
 * default 15-minute revalidate (persisting across builds in .next/cache/fetch-cache), so Studio edits
 * could take 15 minutes to appear and a build right after publishing could still render old content.
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  return normalize(await client.fetch(query, params, {cache: 'no-store'})) as T;
}
