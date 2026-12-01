import 'server-only';
import {cacheLife, cacheTag} from 'next/cache';
import {reports as mockReports} from '@/data/mock/reports';
import {resolveLocalized} from '@/lib/i18n/localize';
import {sanityFetch} from '@/lib/sanity/client';
import {REPORTS_QUERY} from '@/lib/sanity/queries';
import type {Locale} from '@/types/common';
import type {Report, ReportDoc} from '@/types/misc';
import {isMockContent} from './source';

async function getReportDocs(): Promise<ReportDoc[]> {
  'use cache';
  if (isMockContent()) return [...mockReports].sort((a, b) => b.year - a.year);
  cacheLife('minutes'); // Studio edits show up within about a minute
  cacheTag('sanity', 'sanity:report');
  return sanityFetch<ReportDoc[]>(REPORTS_QUERY);
}

export async function getReports(locale: Locale): Promise<Report[]> {
  'use cache';
  return resolveLocalized(await getReportDocs(), locale);
}
