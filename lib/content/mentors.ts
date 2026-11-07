import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {mentors as mockMentors} from '@/data/mock/mentors';
import {localize, resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {MENTORS_QUERY} from '@/lib/sanity/queries';
import {isMockContent} from './source';
import type {Locale} from '@/types/common';
import type {Mentor, MentorDoc} from '@/types/mentor';

const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'ko' : 'en');

/** Every mentor document, sorted by `order` (locale-independent, so one cache entry serves en and ko). */
export async function getMentorDocs(): Promise<MentorDoc[]> {
  'use cache';
  if (isMockContent()) return [...mockMentors].sort((a, b) => a.order - b.order);
  // Sanity data only: a short lifetime here also shortens the callers' default-profile caches.
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:mentor');
  return sanityFetch<MentorDoc[]>(MENTORS_QUERY);
}

export async function getMentors(locale: Locale): Promise<Mentor[]> {
  'use cache';
  // `testimonial` is dropped: it feeds the testimonial sections, not the client-side mentor cards.
  return (await getMentorDocs()).map((doc) => ({
    ...resolveLocalized({...doc, testimonial: undefined}, locale),
    nameAlt: localize(doc.name, otherLocale(locale)),
  }));
}

export async function getFeaturedMentors(locale: Locale, limit = 4): Promise<Mentor[]> {
  'use cache';
  return (await getMentors(locale)).filter((mentor) => mentor.featured).slice(0, limit);
}
