import type {ReactNode} from 'react';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import {Container} from './Container';

export type SectionTone = 'default' | 'surface' | 'primary';
/** Vertical padding in px at desktop, as measured in the Figma frame (smaller below 1024px). */
export type SectionSpace = 40 | 48 | 64 | 96 | 115 | 135;

const toneClasses: Record<SectionTone, string> = {
  default: 'bg-surface',
  surface: 'bg-surface',
  primary: 'on-dark bg-ink text-on-dark',
};

// Full class names so Tailwind can see them.
const topClasses = {40: 'section-pt-40', 48: 'section-pt-48', 64: 'section-pt-64', 96: 'section-pt-96', 115: 'section-pt-115', 135: 'section-pt-135'} as const;
const bottomClasses = {40: 'section-pb-40', 48: 'section-pb-48', 64: 'section-pb-64', 96: 'section-pb-96', 115: 'section-pb-115', 135: 'section-pb-135'} as const;

type SectionProps = {
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
  space?: SectionSpace;
  /** Bottom padding when it differs from `space` (Figma frames with a fixed height). */
  spaceBottom?: SectionSpace;
  className?: string;
  /** Wrap children in the page container (default true). */
  contained?: boolean;
  /** Design-review component ID (lib/utils/cid.ts). */
  cid?: string;
  children: ReactNode;
};

export function Section({id, labelledBy, tone = 'default', space = 96, spaceBottom = space, className, contained = true, cid, children}: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(topClasses[space], bottomClasses[spaceBottom], toneClasses[tone], className)} {...cidAttrs(cid, 'Section')}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
