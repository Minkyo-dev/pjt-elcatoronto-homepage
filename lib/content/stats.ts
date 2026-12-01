import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {stats as mockStats} from '@/data/mock/stats';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {STATS_QUERY} from '@/lib/sanity/queries';
import type {Locale} from '@/types/common';
import type {Stat, StatDoc, StatGroup} from '@/types/misc';
import {isMockContent} from './source';

async function getStatDocs(group: StatGroup): Promise<StatDoc[]> {
  'use cache';
  if (isMockContent()) return mockStats.filter((stat) => stat.group === group).sort((a, b) => a.order - b.order);
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:stat');
  return sanityFetch<StatDoc[]>(STATS_QUERY, {group});
}

export async function getStats(locale: Locale, group: StatGroup): Promise<Stat[]> {
  'use cache';
  return resolveLocalized(await getStatDocs(group), locale);
}
