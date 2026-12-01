'use client';

import {ChevronLeft, ChevronRight} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import {prefersReducedMotion} from '@/lib/utils/motion';

type ScrollerProps = {
  label: string;
  items: {key: string; node: ReactNode}[];
  /** Width classes for each item, e.g. 'w-[85%] sm:w-[45%] lg:w-[calc((100%-3rem)/3)]'. */
  itemClassName?: string;
  /**
   * 'top': previous/next buttons above the list, scrollbar visible.
   * 'sides': buttons centered on the list's left and right edges, scrollbar hidden; a button disappears at its end.
   */
  controls?: 'top' | 'sides';
  cid?: string;
};

const buttonClass =
  'inline-flex size-11 items-center justify-center rounded-full border border-ink bg-surface text-ink transition-colors duration-150 hover:bg-line disabled:cursor-default';

/** Horizontal, snap-scrolling list. The list itself is focusable so arrow keys scroll it. */
export function Scroller({label, items, itemClassName = 'w-[85%] sm:w-[45%] lg:w-[calc((100%-3rem)/3)]', controls = 'top', cid}: ScrollerProps) {
  const t = useTranslations('Common');
  const listRef = useRef<HTMLUListElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [edges, setEdges] = useState({start: true, end: false});

  // A button that just reached its end becomes disabled; hand keyboard focus to the other one.
  useEffect(() => {
    const active = document.activeElement;
    if (edges.end && active === nextRef.current) prevRef.current?.focus();
    if (edges.start && active === prevRef.current) nextRef.current?.focus();
  }, [edges]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const start = list.scrollLeft <= 1;
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
      setEdges((current) => (current.start === start && current.end === end ? current : {start, end}));
    };
    update();
    list.addEventListener('scroll', update, {passive: true});
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => {
      list.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [items.length]);

  function scrollByItem(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;
    const first = list.querySelector('li');
    const step = first ? first.getBoundingClientRect().width + 24 : list.clientWidth;
    list.scrollBy({left: direction * step, behavior: prefersReducedMotion() ? 'auto' : 'smooth'});
  }

  const sides = controls === 'sides';
  const button = (direction: 1 | -1) => {
    const atEdge = direction === -1 ? edges.start : edges.end;
    return (
      <button
        ref={direction === -1 ? prevRef : nextRef}
        type="button"
        onClick={() => scrollByItem(direction)}
        aria-label={t(direction === -1 ? 'previous' : 'next')}
        disabled={atEdge}
        className={cn(
          buttonClass,
          sides
            ? cn(
                'absolute top-1/2 z-10 -translate-y-1/2 shadow-float',
                direction === -1 ? '-start-3 sm:-start-5.5' : '-end-3 sm:-end-5.5',
                atEdge && 'invisible',
              )
            : 'disabled:opacity-40',
        )}
      >
        {direction === -1 ? <ChevronLeft aria-hidden="true" className="size-5" /> : <ChevronRight aria-hidden="true" className="size-5" />}
      </button>
    );
  };

  return (
    <div className={cn(sides && 'relative')} {...cidAttrs(cid, 'Scroller')}>
      {sides ? null : (
        <div className="mb-4 flex justify-end gap-2">
          {button(-1)}
          {button(1)}
        </div>
      )}
      <ul
        ref={listRef}
        tabIndex={0}
        aria-label={t('scrollerLabel', {label})}
        className={cn(
          'relative flex snap-x snap-mandatory gap-6 overflow-x-auto',
          sides ? '-my-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' : 'pb-4',
        )}
      >
        {items.map((item) => (
          <li key={item.key} className={cn('shrink-0 snap-start', itemClassName)}>
            {item.node}
          </li>
        ))}
      </ul>
      {sides ? (
        <>
          {button(-1)}
          {button(1)}
        </>
      ) : null}
    </div>
  );
}
