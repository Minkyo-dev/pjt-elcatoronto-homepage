import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {posts as mockPosts} from '@/data/mock/posts';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {withAlt} from '@/lib/sanity/images';
import {POSTS_QUERY} from '@/lib/sanity/queries';
import {toTorontoIso} from '@/lib/utils/toronto-time';
import type {ImageAsset, Locale} from '@/types/common';
import type {Post, PostDoc, PostKind} from '@/types/event';
import {isMockContent} from './source';

type FetchedPost = Omit<PostDoc, 'coverImage'> & {coverImage: ImageAsset};

/** Every post document, newest first. */
export async function getPostDocs(): Promise<PostDoc[]> {
  'use cache';
  if (isMockContent()) return [...mockPosts].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:post');
  const docs = await sanityFetch<FetchedPost[]>(POSTS_QUERY);
  return docs.map((doc) => ({
    ...doc,
    publishedAt: toTorontoIso(doc.publishedAt),
    coverImage: withAlt(doc.coverImage, doc.title),
  }));
}

export async function getPosts(options: {locale: Locale; kind?: PostKind}): Promise<Post[]> {
  'use cache';
  const {locale, kind} = options;
  return resolveLocalized(
    (await getPostDocs()).filter((post) => !kind || post.kind === kind),
    locale,
  );
}
