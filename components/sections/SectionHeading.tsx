import type {ReactNode} from 'react';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';

/** Space below the heading in px (Figma). */
const SPACING = {0: 'mb-0', 24: 'mb-6', 32: 'mb-8', 40: 'mb-10'} as const;

type SectionHeadingProps = {
  /** id of the h2 — pass the same value to Section's `labelledBy`. */
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'start' | 'center';
  tone?: 'default' | 'dark';
  action?: ReactNode;
  /** Space below the heading in px: 40 (default), 32, 24, 0. */
  spacing?: keyof typeof SPACING;
  /** Intro size: 'base' 16px (default) or 'lead' 18px. */
  introSize?: 'base' | 'lead';
  className?: string;
  cid?: string;
};

/** Section title block: 40px bold title, optional 16px intro, optional action aligned to the bottom right. */
export function SectionHeading({id, eyebrow, title, intro, align = 'start', tone = 'default', action, spacing = 40, introSize = 'base', className, cid}: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        SPACING[spacing],
        action ? 'sm:flex-row sm:items-end sm:justify-between sm:gap-8' : undefined,
        align === 'center' && 'items-center text-center',
        className,
      )}
      {...cidAttrs(cid, 'SectionHeading')}
    >
      <div className={cn('flex min-w-0 flex-col gap-3', align === 'center' ? 'max-w-heading items-center' : 'flex-1')}>
        {eyebrow ? <p className={cn('text-eyebrow font-semibold', dark ? 'text-on-dark-muted' : 'text-ink')}>{eyebrow}</p> : null}
        <h2 id={id} className={cn('text-h2 font-bold text-balance', dark ? 'text-on-dark' : 'text-ink')}>
          {title}
        </h2>
        {intro ? <p className={cn('max-w-body whitespace-pre-line', introSize === 'lead' && 'text-lead', dark ? 'text-on-dark-muted' : 'text-ink-muted')}>{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
