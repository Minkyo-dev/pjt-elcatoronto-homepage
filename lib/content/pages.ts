import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {aboutPage} from '@/data/mock/pages/about';
import {contactPage} from '@/data/mock/pages/contact';
import {donatePage} from '@/data/mock/pages/donate';
import {eventsPage} from '@/data/mock/pages/events';
import {homePage} from '@/data/mock/pages/home';
import {mentorshipPage} from '@/data/mock/pages/mentorship';
import {mentorsPage} from '@/data/mock/pages/mentors';
import {reportsPage} from '@/data/mock/pages/reports';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {NEXT_COHORT_QUERY} from '@/lib/sanity/queries';
import {getEvents} from './events';
import {isMockContent} from './source';
import type {Flags, Locale, Localized} from '@/types/common';
import type {
  AboutPage,
  ContactPage,
  DonatePage,
  EventsPage,
  HomePage,
  MentorshipPage,
  MentorsPage,
  ReportsPage,
} from '@/types/pages';

export async function getHomePage(locale: Locale, now?: string): Promise<HomePage> {
  'use cache';
  const page = resolveLocalized(homePage, locale);
  const upcoming = await getEvents({locale, status: 'upcoming', now});
  const heroSlides = page.heroSlides.flatMap((slide) => {
    if (slide.kind !== 'event') return [slide];
    const event =
      upcoming.find((item) => item.slug === slide.eventSlug) ?? upcoming.find((item) => item.featured) ?? upcoming[0];
    if (!event) return [];
    const authored = event.slug === slide.eventSlug;
    return [
      {
        ...slide,
        eventSlug: event.slug,
        title: authored ? slide.title : event.title,
        body: authored ? slide.body : event.summary,
        media: {...slide.media, image: event.coverImage},
        ctas: slide.ctas.map((cta, index) => (index === 0 ? {...cta, href: `/events-news/${event.slug}`} : cta)),
      },
    ];
  });
  return {...page, heroSlides};
}

export async function getAboutPage(locale: Locale): Promise<AboutPage> {
  'use cache';
  return resolveLocalized(aboutPage, locale);
}

export async function getReportsPage(locale: Locale): Promise<ReportsPage> {
  'use cache';
  return resolveLocalized(reportsPage, locale);
}

type NextCohortDoc = Flags & {label: Localized; deadline?: Localized};

/** The "다음 기수" singleton in Sanity (document ID `nextCohort`), or null when it has not been published. */
async function getNextCohortDoc(): Promise<NextCohortDoc | null> {
  'use cache';
  if (isMockContent()) return null;
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:nextCohort');
  return (await sanityFetch<NextCohortDoc | null>(NEXT_COHORT_QUERY)) ?? null;
}

export async function getMentorshipPage(locale: Locale): Promise<MentorshipPage> {
  'use cache';
  const nextCohort = await getNextCohortDoc();
  if (!nextCohort?.label) return resolveLocalized(mentorshipPage, locale);
  const {apply} = mentorshipPage;
  return resolveLocalized(
    {
      ...mentorshipPage,
      apply: {
        ...apply,
        nextCohort: nextCohort.label,
        // A blank deadline in the Studio hides the sample date instead of showing it.
        deadline: nextCohort.deadline ?? {en: ''},
        isSample: nextCohort.isSample,
        needsReview: nextCohort.needsReview,
      },
    },
    locale,
  );
}

export async function getMentorsPage(locale: Locale): Promise<MentorsPage> {
  'use cache';
  return resolveLocalized(mentorsPage, locale);
}

export async function getDonatePage(locale: Locale): Promise<DonatePage> {
  'use cache';
  return resolveLocalized(donatePage, locale);
}

export async function getEventsPage(locale: Locale): Promise<EventsPage> {
  'use cache';
  return resolveLocalized(eventsPage, locale);
}

export async function getContactPage(locale: Locale): Promise<ContactPage> {
  'use cache';
  return resolveLocalized(contactPage, locale);
}
