import type {SlugValidationContext} from 'sanity';

/** Posts and events share /events-news/<slug>, so a slug must be unique across both types. */
export async function uniqueContentSlug(slug: string, context: SlugValidationContext): Promise<boolean> {
  const {document, getClient} = context;
  const id = document?._id.replace(/^drafts\./, '');
  const client = getClient({apiVersion: '2025-02-19'});
  const count = await client.fetch<number>(
    'count(*[_type in ["post", "event"] && slug.current == $slug && !(_id in [$draft, $published])])',
    {slug, draft: `drafts.${id}`, published: id},
  );
  return count === 0;
}
