import type {ReactNode} from 'react';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';

// Column widths in px at 1440 (Figma). Both columns shrink together between 1024 and 1280px.
const START = {368: 'lg:basis-92', 600: 'lg:basis-150'} as const;
const END = {584: 'lg:basis-146', 696: 'lg:basis-174', 776: 'lg:basis-194'} as const;

type SplitColumnsProps = {
  /** Left column, usually a SectionHeading. */
  start: ReactNode;
  startWidth: keyof typeof START;
  endWidth: keyof typeof END;
  children: ReactNode;
  cid?: string;
};

/**
 * Two columns pushed to the container edges: heading on the left, content on the right
 * (Figma MSP-04, MSP-05, MSP-09). Stacks below 1024px.
 */
export function SplitColumns({start, startWidth, endWidth, children, cid}: SplitColumnsProps) {
  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between xl:gap-0" {...cidAttrs(cid, 'SplitColumns')}>
      <div className={cn('min-w-0', START[startWidth])}>{start}</div>
      <div className={cn('min-w-0', END[endWidth])}>{children}</div>
    </div>
  );
}
