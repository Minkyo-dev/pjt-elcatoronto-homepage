import Image from 'next/image';
import {ArrowCircle} from '@/components/ui/ArrowCircle';
import {Card} from '@/components/ui/Card';
import {Link} from '@/lib/i18n/navigation';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import type {GetInvolvedCardView} from '@/types/pages';

/** Outlined link cards: title, arrow, short text, photo (Figma HOM-09). The whole card is the link. */
export function GetInvolvedCards({cards, cid}: {cards: GetInvolvedCardView[]; cid?: string}) {
  return (
    <ul className="grid gap-6 lg:grid-cols-3" {...cidAttrs(cid, 'GetInvolvedCards')}>
      {cards.map((card) => (
        <Card key={card.href} as="li" size="lg" outlined className="group relative flex flex-col" cid={itemCid(cid)} cidName="GetInvolvedCard">
          <div className="flex flex-col gap-5 px-7 pt-7 pb-6 lg:min-h-50.5">
            <div className="flex min-h-11 items-center justify-between gap-4">
              <h3 className="text-card-title text-ink">
                <Link href={card.href} className="after:absolute after:inset-0 after:rounded-card-lg group-hover:underline">
                  {card.title}
                </Link>
              </h3>
              <ArrowCircle />
            </div>
            <p className="leading-card text-ink-muted">{card.body}</p>
          </div>
          <div className="relative mt-auto aspect-[378/197] w-full">
            <Image src={card.image.url} alt={card.image.alt} fill sizes="(min-width: 1024px) 24rem, 100vw" className="object-cover" />
          </div>
        </Card>
      ))}
    </ul>
  );
}
