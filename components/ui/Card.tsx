import type {ReactNode} from 'react';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';

type CardProps = {
  as?: 'div' | 'li' | 'article' | 'figure';
  /** 1px dark outline (testimonials, get-involved cards). Without it the card blends into the white page. */
  outlined?: boolean;
  /** 'md' = 25px radius with 24px padding; 'lg' = 28px radius, no padding, clips media to the corners. */
  size?: 'md' | 'lg';
  /** Padding for `size="md"`: 'md' 24px, 'lg' 36px × 32px (About mission/vision). */
  padding?: 'md' | 'lg';
  className?: string;
  cid?: string;
  cidName?: string;
  children: ReactNode;
};

/** Surface for every card in the design system. */
export function Card({as: Element = 'div', outlined, size = 'md', padding = 'md', className, cid, cidName = 'Card', children}: CardProps) {
  return (
    <Element
      className={cn(
        'bg-surface',
        outlined && 'border border-ink-strong',
        size === 'md' ? cn('rounded-card', padding === 'md' ? 'p-6' : 'px-9 py-8') : 'overflow-hidden rounded-card-lg',
        className,
      )}
      {...cidAttrs(cid, cidName)}
    >
      {children}
    </Element>
  );
}
