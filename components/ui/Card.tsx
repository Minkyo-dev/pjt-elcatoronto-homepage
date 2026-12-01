import type {ReactNode} from 'react';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';

type CardProps = {
  as?: 'div' | 'li' | 'article' | 'figure';
  /** 1px dark outline (testimonials, get-involved cards). Without it the card blends into the white page. */
  outlined?: boolean;
  /** 'md' = 25px radius with 24px padding; 'lg' = 28px radius, no padding, clips media to the corners. */
  size?: 'md' | 'lg';
  className?: string;
  cid?: string;
  cidName?: string;
  children: ReactNode;
};

/** Surface for every card in the design system. */
export function Card({as: Element = 'div', outlined, size = 'md', className, cid, cidName = 'Card', children}: CardProps) {
  return (
    <Element
      className={cn(
        'bg-surface',
        outlined && 'border border-ink-strong',
        size === 'md' ? 'rounded-card p-6' : 'overflow-hidden rounded-card-lg',
        className,
      )}
      {...cidAttrs(cid, cidName)}
    >
      {children}
    </Element>
  );
}
