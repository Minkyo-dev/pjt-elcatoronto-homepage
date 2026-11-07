import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {sponsors as mockSponsors} from '@/data/mock/sponsors';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {withAlt} from '@/lib/sanity/images';
import {SPONSORS_QUERY} from '@/lib/sanity/queries';
import type {ImageAsset, Locale} from '@/types/common';
import type {Sponsor, SponsorDoc} from '@/types/misc';
import {isMockContent} from './source';

type FetchedSponsor = Omit<SponsorDoc, 'logo'> & {logo?: Omit<ImageAsset, 'alt'>};

async function getSponsorDocs(): Promise<SponsorDoc[]> {
  'use cache';
  if (isMockContent()) return [...mockSponsors].sort((a, b) => a.order - b.order);
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:sponsor');
  const docs = await sanityFetch<FetchedSponsor[]>(SPONSORS_QUERY);
  return docs.map((doc) => ({...doc, logo: withAlt(doc.logo, {en: doc.name})}));
}

export async function getSponsors(locale: Locale): Promise<Sponsor[]> {
  'use cache';
  return resolveLocalized(await getSponsorDocs(), locale);
}
