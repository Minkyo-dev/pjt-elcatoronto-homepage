'use client';

import {Search, SearchX} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {type ReactNode, useDeferredValue, useId, useMemo, useRef, useState} from 'react';
import {MentorShowcase} from '@/components/sections/MentorShowcase';
import {Button} from '@/components/ui/Button';
import {EmptyState} from '@/components/ui/EmptyState';
import {Input} from '@/components/ui/Input';
import {useRevealFocus} from '@/lib/hooks/useRevealFocus';
import {filterMentors} from '@/lib/content/helpers/mentors';
import {cidAttrs, subCid} from '@/lib/utils/cid';
import type {Mentor} from '@/types/mentor';

/** Cards per page: three rows of two (Figma MTR-03). */
const PAGE_SIZE = 6;

type MentorDirectoryProps = {
  mentors: Mentor[];
  label: string;
  /** Section heading, shown left of the search field. */
  heading: ReactNode;
  /** Section cid of the host section; its SectionHeading is component 01, so the directory labels 02–06. */
  cid?: string;
  /** Section-level cid of the mentor profile dialog. */
  dialogCid?: string;
};

export function MentorDirectory({mentors, label, heading, cid, dialogCid}: MentorDirectoryProps) {
  const t = useTranslations('Mentors');
  const tCommon = useTranslations('Common');
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const {listRef, reveal} = useRevealFocus<HTMLDivElement>(visibleCount);
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => filterMentors(mentors, deferredQuery), [mentors, deferredQuery]);

  function updateQuery(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Figma "All Mentors · Heading and search": heading on the left, search on the right. */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-14">
        <div className="min-w-0 flex-1">{heading}</div>
        <div className="flex flex-col gap-2 lg:w-80" {...cidAttrs(subCid(cid, 2), 'MentorSearch')}>
          <label htmlFor={`${id}-search`} className="text-sm font-semibold text-ink">
            {t('searchLabel')}
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-ink-muted" />
            <Input
              ref={inputRef}
              id={`${id}-search`}
              type="search"
              autoComplete="off"
              value={query}
              placeholder={t('searchPlaceholder')}
              onChange={(event) => updateQuery(event.target.value)}
              className="ps-10"
            />
          </div>
        </div>
      </div>

      <p role="status" className="text-sm text-ink-muted" {...cidAttrs(subCid(cid, 3), 'ResultCount')}>
        {t('resultCount', {total: results.length, shown: Math.min(visibleCount, results.length)})}
      </p>

      {results.length === 0 ? (
        <EmptyState
          icon={<SearchX aria-hidden="true" className="size-8 text-ink-muted" />}
          title={t('emptyTitle')}
          body={t('emptyBody')}
          cid={subCid(cid, 5)}
          action={
            <Button
              variant="secondary"
              onClick={() => {
                updateQuery('');
                inputRef.current?.focus();
              }}
            >
              {t('clearSearch')}
            </Button>
          }
        />
      ) : (
        <div ref={listRef}>
          <MentorShowcase mentors={results.slice(0, visibleCount)} label={label} cid={subCid(cid, 4)} dialogCid={dialogCid} />
        </div>
      )}

      {visibleCount < results.length ? (
        <Button
          className="self-center"
          cid={subCid(cid, 6)}
          onClick={() => {
            reveal(visibleCount);
            setVisibleCount((count) => count + PAGE_SIZE);
          }}
        >
          {tCommon('loadMore')}
        </Button>
      ) : null}
    </div>
  );
}
