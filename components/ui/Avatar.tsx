import Image from 'next/image';
import {getInitials} from '@/lib/utils/avatar';
import {cn} from '@/lib/utils/cn';
import type {ImageView} from '@/types/common';

const SIZES = {md: 'size-12 text-base', lg: 'size-16 text-xl'} as const;

/** Decorative: the person's name is always rendered as text next to it. */
/** `tone`: 'strong' = ink-strong (Home HOM-08) or 'ink' (Mentorship MSP-08, Mentors MTR-03). */
export function Avatar({name, size = 'md', tone = 'strong', photo}: {name: string; size?: keyof typeof SIZES; tone?: 'strong' | 'ink'; photo?: ImageView}) {
  if (photo) {
    return (
      <span className={cn('relative inline-block shrink-0 overflow-hidden rounded-full', SIZES[size])}>
        <Image src={photo.url} alt="" fill sizes="4rem" className="object-cover" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-bold text-on-dark', tone === 'ink' ? 'bg-ink' : 'bg-ink-strong', SIZES[size])}
    >
      {getInitials(name)}
    </span>
  );
}
