import {cidAttrs, itemCid} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';

type Fact = {label: string; value: string};

type FactListProps = {
  facts: Fact[];
  /** 'row': up to four across (Figma MSP-06). 'stack': one per line (Figma MSP-09 key dates). */
  layout?: 'row' | 'stack';
  /** Value style: 'lead' 18px bold (MSP-06) or 'base' 16px semibold (MSP-09). */
  emphasis?: 'lead' | 'base';
  cid?: string;
};

/** Outlined label/value boxes (8px corners, 24px padding). */
export function FactList({facts, layout = 'row', emphasis = 'lead', cid}: FactListProps) {
  return (
    <dl className={layout === 'row' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4' : 'flex flex-col gap-4'} {...cidAttrs(cid, 'FactList')}>
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col gap-3 rounded-media border border-ink bg-surface p-6" {...cidAttrs(itemCid(cid), 'Fact')}>
          <dt className="text-sm text-ink-muted">{fact.label}</dt>
          <dd className={cn('text-ink', emphasis === 'lead' ? 'text-lead font-bold' : 'font-semibold')}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
