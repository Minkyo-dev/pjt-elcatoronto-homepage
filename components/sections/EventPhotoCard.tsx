import {useFormatter} from 'next-intl';
import Image from 'next/image';
import {Link} from '@/lib/i18n/navigation';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import type {ContentItem} from '@/types/event';

const TIME_ZONE = 'America/Toronto';

/** "EST" / "EDT" for the event's date. English abbreviations are used in both locales (Korean has none). */
function zoneAbbreviation(iso: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {timeZone: TIME_ZONE, timeZoneName: 'short'}).formatToParts(new Date(iso));
  return parts.find((part) => part.type === 'timeZoneName')?.value ?? '';
}

// Figma sizes: 'lg' is the 1184×400 featured card (EVT-02), 'md' the 379×500 grid card (EVT-04, past carousel).
const SIZES = {
  lg: {
    card: 'h-100',
    inset: 'inset-x-7 bottom-7',
    title: 'text-photo-lg font-bold',
    gap: 'gap-5',
    label: 'text-lead/photo font-semibold',
    venueMode: 'text-lead/photo font-semibold',
    venueLabel: 'text-base/photo',
    timeColumn: 'w-44',
    date: 'text-xl/photo font-bold',
    time: 'text-lead/photo',
    zone: 'text-sm/photo',
    sizes: '(min-width: 1280px) 74rem, 100vw',
  },
  md: {
    card: 'h-125',
    inset: 'inset-x-7 bottom-6',
    title: 'text-photo font-bold',
    gap: 'gap-3',
    label: 'text-lead font-semibold',
    venueMode: 'text-xs font-semibold',
    venueLabel: 'text-2xs',
    timeColumn: 'w-28',
    date: 'text-meta font-bold',
    time: 'text-xs',
    zone: 'text-3xs',
    sizes: '(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 85vw',
  },
} as const;

type EventPhotoCardProps = {
  item: ContentItem;
  size?: keyof typeof SIZES;
  /** Small label in the top-left corner (featured card). */
  label?: string;
  /** Heading level of the title: h2 for the featured card, h3 inside a titled section. */
  headingLevel?: 'h2' | 'h3';
  /** Where-label for events, e.g. "In person" (posts have no venue). */
  modeLabel?: string;
  eager?: boolean;
  cid?: string;
};

/**
 * Full-bleed photo card with a dark gradient and white caption: title, venue, and date/time on the right.
 * The whole card links to the detail page (stretched title link).
 */
export function EventPhotoCard({item, size = 'md', label, headingLevel = 'h3', modeLabel, eager, cid}: EventPhotoCardProps) {
  const format = useFormatter();
  const s = SIZES[size];
  const Heading = headingLevel;
  const date = item.type === 'event' ? item.startsAt : item.publishedAt;
  const when = new Date(date);

  return (
    <article
      className={cn(
        'on-dark relative isolate overflow-hidden rounded-panel bg-ink text-on-dark',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ink-strong has-[a:focus-visible]:outline',
        s.card,
      )}
      {...cidAttrs(cid, 'EventPhotoCard')}
    >
      <Image
        src={item.coverImage.url}
        alt=""
        fill
        sizes={s.sizes}
        loading={eager ? 'eager' : undefined}
        fetchPriority={eager ? 'high' : undefined}
        className="-z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-black/8 via-45% to-black/80" />
      {label ? <p className={cn('absolute top-7 left-7', s.label)}>{label}</p> : null}
      <div className={cn('absolute flex flex-col', s.inset, s.gap)}>
        <Heading className={s.title}>
          <Link href={`/events-news/${item.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none hover:underline">
            {item.title}
          </Link>
        </Heading>
        <div className="flex items-start gap-2.5">
          <div className="flex min-w-0 flex-1 flex-col gap-0.75">
            {item.type === 'event' ? (
              <>
                {modeLabel ? <p className={s.venueMode}>{modeLabel}</p> : null}
                <p className={cn('text-on-dark/75', s.venueLabel)}>{item.location.label}</p>
              </>
            ) : null}
          </div>
          <p className={cn('flex shrink-0 flex-col items-end gap-0.75 text-end whitespace-nowrap', s.timeColumn)}>
            <time dateTime={date} className={s.date}>
              {format.dateTime(when, {dateStyle: 'medium'})}
            </time>
            {item.type === 'event' ? (
              <>
                <span className={s.time}>{format.dateTime(when, {timeStyle: 'short'})}</span>
                <span className={cn('text-on-dark/75', s.zone)}>{zoneAbbreviation(date)}</span>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </article>
  );
}
