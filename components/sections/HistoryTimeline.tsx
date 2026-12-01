import {cidAttrs, itemCid} from '@/lib/utils/cid';
import type {HistoryEntry} from '@/types/misc';

/** Year column + title and description, separated by dark rules (Figma ABT-04: fixed 115.67px rows, 26px top padding). */
export function HistoryTimeline({entries, cid}: {entries: HistoryEntry[]; cid?: string}) {
  return (
    <ol className="border-b border-ink-strong" {...cidAttrs(cid, 'HistoryTimeline')}>
      {entries.map((entry) => (
        <li
          key={entry._id}
          className="flex flex-col gap-3 border-t border-ink-strong pt-6.5 pb-[1.4167rem] sm:flex-row sm:gap-12"
          {...cidAttrs(itemCid(cid), 'HistoryEntry')}
        >
          <p className="text-year font-semibold text-ink sm:w-56 sm:shrink-0">{entry.year}</p>
          <div className="flex flex-1 flex-col gap-3">
            <h3 className="text-h3/7.5 font-bold text-ink">{entry.title}</h3>
            {entry.body ? <p className="text-ink-muted">{entry.body}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
