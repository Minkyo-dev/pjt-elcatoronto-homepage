import 'server-only';

/**
 * Where mentor/mentee content comes from. Defaults to Sanity; `ELCA_CONTENT_SOURCE=mock` reads
 * `data/mock/**` instead (unit and E2E tests set it so they don't depend on CMS content).
 */
export function isMockContent(): boolean {
  return process.env.ELCA_CONTENT_SOURCE === 'mock';
}
