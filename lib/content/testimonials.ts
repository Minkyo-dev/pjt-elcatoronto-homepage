import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {testimonials as mockTestimonials} from '@/data/mock/testimonials';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {MENTEES_WITH_TESTIMONIAL_QUERY} from '@/lib/sanity/queries';
import {getMentorDocs} from './mentors';
import {isMockContent} from './source';
import type {Locale} from '@/types/common';
import type {MenteeDoc, Testimonial, TestimonialDoc} from '@/types/people';

/**
 * In Sanity there is no testimonial document: quotes are a field on mentee and mentor documents.
 * Mentee quotes come first (by mentee order), then mentor quotes (by mentor order).
 */
async function getTestimonialDocs(): Promise<TestimonialDoc[]> {
  'use cache';
  if (isMockContent()) return [...mockTestimonials].sort((a, b) => a.order - b.order);
  // Sanity data only: a short lifetime here also shortens the callers' default-profile caches.
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:mentee');

  const [mentees, mentors] = await Promise.all([
    sanityFetch<(MenteeDoc & {testimonial: NonNullable<MenteeDoc['testimonial']>})[]>(MENTEES_WITH_TESTIMONIAL_QUERY),
    getMentorDocs(),
  ]);

  const fromMentees = mentees.map(
    ({_id, name, cohort, context, testimonial, isSample, needsReview}): Omit<TestimonialDoc, 'order'> => ({
      _id, _type: 'testimonial', authorType: 'mentee', quote: testimonial, name, cohort, context, isSample, needsReview,
    }),
  );
  const fromMentors = mentors.flatMap(
    ({_id, name, cohort, cohortRole, testimonial, isSample, needsReview}): Omit<TestimonialDoc, 'order'>[] =>
      testimonial?.en
        ? [{_id, _type: 'testimonial', authorType: 'mentor', quote: testimonial, name, cohort, context: cohortRole, isSample, needsReview}]
        : [],
  );
  return [...fromMentees, ...fromMentors].map((doc, index) => ({...doc, order: index + 1}));
}

export async function getTestimonials(
  locale: Locale,
  options: {authorType?: 'mentee' | 'mentor'} = {},
): Promise<Testimonial[]> {
  'use cache';
  return resolveLocalized(
    (await getTestimonialDocs()).filter((item) => !options.authorType || item.authorType === options.authorType),
    locale,
  );
}
