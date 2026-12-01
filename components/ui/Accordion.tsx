import type {ReactNode} from 'react';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import {AssetIcon} from './AssetIcon';

export type AccordionItem = {id: string; title: string; content: ReactNode};

/** Native <details>: keyboard and screen-reader support come from the browser. Dark rules between rows (Figma FAQ). */
export function Accordion({items, className, cid}: {items: AccordionItem[]; className?: string; cid?: string}) {
  return (
    <div className={cn('border-b border-ink-strong', className)} {...cidAttrs(cid, 'Accordion')}>
      {items.map((item) => (
        <details key={item.id} id={item.id} className="group border-t border-ink-strong" {...cidAttrs(itemCid(cid), 'AccordionItem')}>
          <summary className="flex cursor-pointer list-none items-center gap-4 py-5.25 text-sm/[1.375rem] font-semibold text-ink-muted group-open:font-normal [&::-webkit-details-marker]:hidden">
            <span className="flex-1">{item.title}</span>
            <AssetIcon name="plus" className="group-open:hidden" />
            <span className="hidden group-open:block">
              <AssetIcon name="minus" />
            </span>
          </summary>
          <div className="pe-9 pb-5">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
