import type {ReactNode} from 'react';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import {Container} from './Container';

export type SectionTone = 'default' | 'surface' | 'primary';
/** Vertical padding at desktop: sm 40px, md 96px, lg 115px, xl 135px (smaller below 1024px). */
export type SectionSpace = 'sm' | 'md' | 'lg' | 'xl';

const toneClasses: Record<SectionTone, string> = {
  default: 'bg-surface',
  surface: 'bg-surface',
  primary: 'on-dark bg-ink text-on-dark',
};

const spaceClasses: Record<SectionSpace, string> = {
  sm: 'section-y-sm',
  md: 'section-y',
  lg: 'section-y-lg',
  xl: 'section-y-xl',
};

type SectionProps = {
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
  space?: SectionSpace;
  className?: string;
  /** Wrap children in the page container (default true). */
  contained?: boolean;
  /** Design-review component ID (lib/utils/cid.ts). */
  cid?: string;
  children: ReactNode;
};

export function Section({id, labelledBy, tone = 'default', space = 'md', className, contained = true, cid, children}: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(spaceClasses[space], toneClasses[tone], className)} {...cidAttrs(cid, 'Section')}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
