import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {Section} from '@/components/layout/Section';
import {EventForms} from '@/components/pages/events-news/EventForms';
import {CtaPanel} from '@/components/sections/CtaPanel';
import {EventPhotoCard} from '@/components/sections/EventPhotoCard';
import {SectionHeading} from '@/components/sections/SectionHeading';
import {Scroller} from '@/components/ui/Scroller';
import {getFeaturedContent} from '@/lib/content/content';
import {getEvents} from '@/lib/content/events';
import {getEventsPage} from '@/lib/content/pages';
import {assertLocale} from '@/lib/i18n/locale';
import {buildPageMetadata} from '@/lib/i18n/metadata';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import type {EventItem} from '@/types/event';

export async function generateMetadata({params}: PageProps<'/[locale]/events-news'>): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const page = await getEventsPage(locale);
  return buildPageMetadata({locale, path: '/events-news', title: page.seo.title, description: page.seo.description});
}

/**
 * Figma "Events & News · Source · 1440" (67:4130). Events come from Sanity.
 * The featured event replaces the hero; the page title is for screen readers only.
 */
export default async function EventsNewsPage({params}: PageProps<'/[locale]/events-news'>) {
  const locale = assertLocale((await params).locale);
  const [page, featured, upcoming, past, t] = await Promise.all([
    getEventsPage(locale),
    getFeaturedContent(locale),
    getEvents({locale, status: 'upcoming'}),
    getEvents({locale, status: 'past'}),
    getTranslations('Events'),
  ]);
  const mode = (event: EventItem) => t(`location.${event.location.mode}`);
  // The design runs past events oldest to newest, left to right.
  const pastOldestFirst = [...past].sort((a, b) => a.startsAt.localeCompare(b.startsAt));

  return (
    <>
      <section aria-labelledby="page-title" className="on-dark -mt-header bg-ink text-on-dark" {...cidAttrs('EVT-02', 'FeaturedHero')}>
        <div className="container-page pt-28 pb-14 lg:flex lg:min-h-154 lg:flex-col lg:justify-center">
          <h1 id="page-title" className="sr-only">
            {page.hero.title}
          </h1>
          {featured ? (
            <EventPhotoCard
              item={featured}
              size="lg"
              label={page.featured.title}
              headingLevel="h2"
              modeLabel={featured.type === 'event' ? mode(featured) : undefined}
              eager
              cid="EVT-02-02"
            />
          ) : null}
        </div>
      </section>

      <Section id="events" labelledBy="upcoming-title" spaceBottom={40} cid="EVT-04">
        <SectionHeading id="upcoming-title" title={page.upcoming.title} cid="EVT-04-01" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" {...cidAttrs('EVT-04-02', 'CardList')}>
          {upcoming.map((event) => (
            <li key={event._id}>
              <EventPhotoCard item={{...event, type: 'event'}} modeLabel={mode(event)} cid={itemCid('EVT-04-02')} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="past-events" labelledBy="past-title" space={40} spaceBottom={96} cid="EVT-07">
        <SectionHeading id="past-title" title={page.past.title} cid="EVT-07-01" />
        <Scroller
          label={page.past.title}
          controls="sides"
          items={pastOldestFirst.map((event) => ({
            key: event._id,
            node: <EventPhotoCard item={{...event, type: 'event'}} modeLabel={mode(event)} cid={itemCid('EVT-07-02')} />,
          }))}
          cid="EVT-07-02"
        />
      </Section>

      <Section id="host-or-request" labelledBy="forms-title" cid="EVT-08">
        <SectionHeading id="forms-title" title={page.forms.title} spacing={32} cid="EVT-08-01" />
        <EventForms hostIntro={page.forms.hostIntro} requestIntro={page.forms.requestIntro} cid="EVT-08-02" formCid="EVT-08-03" />
      </Section>

      <CtaPanel id="prefooter" block={page.cta} variants={['secondary', 'secondary']} cid="GLB-03" />
    </>
  );
}
