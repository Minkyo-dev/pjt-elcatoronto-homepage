import {AssetIcon, type AssetIconName} from '@/components/ui/AssetIcon';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import type {CardView} from '@/types/common';

type RuledFeatureGridProps = {
  items: CardView[];
  /** Design-file icons in item order (repeats when shorter). */
  icons: AssetIconName[];
  cid?: string;
};

/**
 * Two-column features without card surfaces: a dark rule with the icon at its right end, then a 24px title
 * and a muted body (Figma MSP-02 "Offer cards").
 */
export function RuledFeatureGrid({items, icons, cid}: RuledFeatureGridProps) {
  return (
    <ul className="grid gap-12 py-12 lg:grid-cols-2 lg:gap-x-24 lg:px-14" {...cidAttrs(cid, 'RuledFeatureGrid')}>
      {items.map((item, index) => (
        <li key={item.title} className="flex flex-col gap-4" {...cidAttrs(itemCid(cid), 'RuledFeature')}>
          <div className="flex h-11 justify-end border-b border-ink">
            <AssetIcon name={icons[index % icons.length]} />
          </div>
          <h3 className="text-h3/8 font-normal text-ink">{item.title}</h3>
          <p className="whitespace-pre-line text-ink-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
