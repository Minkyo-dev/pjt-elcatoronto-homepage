import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {events as mockEvents} from '@/data/mock/events';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {withAlt} from '@/lib/sanity/images';
import {EVENTS_QUERY} from '@/lib/sanity/queries';
import {toTorontoIso} from '@/lib/utils/toronto-time';
import type {ImageAsset, Locale} from '@/types/common';
import type {EventDoc, EventItem, EventKind, EventStatus, TimelineYear} from '@/types/event';
import {buildTimeline, getEventStatus, sortEventItems} from './helpers/events';
import {currentTime} from './now';
import {isMockContent} from './source';

type FetchedEvent = Omit<EventDoc, 'coverImage' | 'gallery'> & {coverImage: ImageAsset; gallery?: ImageAsset[]};

/** Every event document (unsorted; status depends on the time, so sorting happens per request). */
export async function getEventDocs(): Promise<EventDoc[]> {
  'use cache';
  if (isMockContent()) return mockEvents;
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:event');
  const docs = await sanityFetch<FetchedEvent[]>(EVENTS_QUERY);
  return docs.map((doc) => ({
    ...doc,
    startsAt: toTorontoIso(doc.startsAt),
    endsAt: toTorontoIso(doc.endsAt),
    coverImage: withAlt(doc.coverImage, doc.title),
    gallery: doc.gallery?.map((image) => withAlt(image, doc.title)),
  }));
}

export function toEventItem(doc: EventDoc, locale: Locale, now: Date): EventItem {
  return {...resolveLocalized(doc, locale), status: getEventStatus(doc, now)};
}

export async function getEvents(options: {
  locale: Locale;
  status?: EventStatus;
  kind?: EventKind;
  now?: string;
}): Promise<EventItem[]> {
  'use cache';
  const {locale, status, kind, now} = options;
  const current = now ? new Date(now) : currentTime();
  const items = (await getEventDocs())
    .map((doc) => toEventItem(doc, locale, current))
    .filter((event) => (!status || event.status === status) && (!kind || event.kind === kind));
  return sortEventItems(items);
}

export async function getEventTimeline(locale: Locale, now?: string): Promise<TimelineYear[]> {
  'use cache';
  return buildTimeline(await getEvents({locale, now}));
}
