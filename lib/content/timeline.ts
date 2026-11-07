import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {history as mockHistory} from '@/data/mock/timeline';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {HISTORY_QUERY} from '@/lib/sanity/queries';
import type {Locale} from '@/types/common';
import type {HistoryEntry, HistoryEntryDoc} from '@/types/misc';
import {isMockContent} from './source';

async function getHistoryDocs(): Promise<HistoryEntryDoc[]> {
  'use cache';
  if (isMockContent()) return [...mockHistory].sort((a, b) => a.order - b.order);
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:timelineEntry');
  return sanityFetch<HistoryEntryDoc[]>(HISTORY_QUERY);
}

export async function getHistory(locale: Locale): Promise<HistoryEntry[]> {
  'use cache';
  return resolveLocalized(await getHistoryDocs(), locale);
}
