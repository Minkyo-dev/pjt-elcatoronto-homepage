import {cn} from '@/lib/utils/cn';

/** Decorative "›" in a dark circle that marks a whole card as a link (Figma HOM-09). */
export function ArrowCircle({className}: {className?: string}) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-[1.6875rem]/7 text-on-dark', className)}
    >
      ›
    </span>
  );
}
