import {AssetIcon, type AssetIconName} from '@/components/ui/AssetIcon';
import {Card} from '@/components/ui/Card';
import {Icon} from '@/components/ui/Icon';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import type {CardView} from '@/types/common';

const COLUMNS = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
} as const;

type CardGridProps = {
  cards: CardView[];
  columns?: keyof typeof COLUMNS;
  /** Use one design-file icon for every card instead of each card's own `icon`. */
  iconAsset?: AssetIconName;
  className?: string;
  cid?: string;
};

/** Icon + title + body cards (Figma HOM-05 program cards). */
export function CardGrid({cards, columns = 3, iconAsset, className, cid}: CardGridProps) {
  return (
    <ul className={cn('grid gap-6', COLUMNS[columns], className)} {...cidAttrs(cid, 'CardGrid')}>
      {cards.map((card) => (
        <Card key={card.title} as="li" className="flex flex-col gap-3" cid={itemCid(cid)}>
          {iconAsset ? <AssetIcon name={iconAsset} /> : card.icon ? <Icon name={card.icon} className="text-ink" /> : null}
          <h3 className="text-h3 font-bold text-ink">{card.title}</h3>
          <p className="text-ink-muted">{card.body}</p>
        </Card>
      ))}
    </ul>
  );
}
