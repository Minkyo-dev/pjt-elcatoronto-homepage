import {AssetIcon} from '@/components/ui/AssetIcon';
import {cidAttrs, itemCid} from '@/lib/utils/cid';

/** Ticked rows divided by dark rules, 18px muted text (Figma MSP-04 "Eligibility checklist"). */
export function CheckList({items, cid}: {items: string[]; cid?: string}) {
  return (
    <ul className="flex flex-col" {...cidAttrs(cid, 'CheckList')}>
      {items.map((item) => (
        <li key={item} className="flex min-h-17.5 items-center gap-4 border-b border-ink py-2" {...cidAttrs(itemCid(cid), 'CheckItem')}>
          <AssetIcon name="check" />
          <span className="text-lead/6.5 text-ink-muted">{item}</span>
        </li>
      ))}
    </ul>
  );
}
