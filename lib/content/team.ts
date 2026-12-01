import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {team as mockTeam} from '@/data/mock/team';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {withAlt} from '@/lib/sanity/images';
import {TEAM_QUERY} from '@/lib/sanity/queries';
import type {ImageAsset, Locale} from '@/types/common';
import type {TeamMember, TeamMemberDoc} from '@/types/people';
import {isMockContent} from './source';

type FetchedTeamMember = Omit<TeamMemberDoc, 'photo'> & {photo?: Omit<ImageAsset, 'alt'>};

async function getTeamDocs(): Promise<TeamMemberDoc[]> {
  'use cache';
  if (isMockContent()) return [...mockTeam].sort((a, b) => a.order - b.order);
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:teamMember');
  const docs = await sanityFetch<FetchedTeamMember[]>(TEAM_QUERY);
  // The avatar sits next to the name, so the photo is decorative (alt '').
  return docs.map((doc) => ({...doc, photo: withAlt(doc.photo)}));
}

export async function getTeamMembers(locale: Locale): Promise<TeamMember[]> {
  'use cache';
  return resolveLocalized(await getTeamDocs(), locale);
}
