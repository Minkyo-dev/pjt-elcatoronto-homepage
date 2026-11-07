import Image from 'next/image';
import {Container} from '@/components/layout/Container';
import {FlagBadges} from '@/components/ui/FlagBadges';
import {cidAttrs, itemCid, subCid} from '@/lib/utils/cid';
import type {Sponsor} from '@/types/misc';

export function SponsorBar({title, sponsors, cid}: {title: string; sponsors: Sponsor[]; cid?: string}) {
  return (
    <section aria-labelledby="sponsors-title" className="border-b border-border bg-surface py-10" {...cidAttrs(cid, 'SponsorBar')}>
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-3 lg:w-48 lg:shrink-0" {...cidAttrs(subCid(cid, 1), 'SponsorTitle')}>
          <h2 id="sponsors-title" className="text-sm font-semibold uppercase tracking-wide text-muted">
            {title}
          </h2>
          <FlagBadges flags={{isSample: sponsors.some((sponsor) => sponsor.isSample)}} />
        </div>
        <ul className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" {...cidAttrs(subCid(cid, 2), 'SponsorList')}>
          {sponsors.map((sponsor) => (
            <li
              key={sponsor._id}
              className="flex min-h-14 items-center justify-center rounded-card border border-border px-3 text-center font-heading text-sm font-bold text-muted"
              {...cidAttrs(itemCid(subCid(cid, 2)), 'SponsorLogo')}
            >
              <SponsorMark sponsor={sponsor} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Logo when one is uploaded (name as alt text), otherwise the name; linked when the sponsor has a URL. */
function SponsorMark({sponsor}: {sponsor: Sponsor}) {
  const mark = sponsor.logo ? (
    <Image
      src={sponsor.logo.url}
      alt={sponsor.name}
      width={sponsor.logo.width}
      height={sponsor.logo.height}
      sizes="10rem"
      className="h-10 w-auto max-w-full object-contain"
    />
  ) : (
    sponsor.name
  );
  if (!sponsor.url) return mark;
  return (
    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className="flex min-h-14 w-full items-center justify-center">
      {mark}
    </a>
  );
}
