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

const VARIANTS = {
  /** Figma HOM-05: no outline, 24px bold title, 16px body. */
  plain: {card: {outlined: false, padding: 'md'}, gap: 'gap-3', title: 'text-h3 font-bold', body: ''},
  /** Figma ABT-02: dark outline, roomier padding, 24px regular title, 18px body. */
  outlined: {card: {outlined: true, padding: 'lg'}, gap: 'gap-6', title: 'text-h3 font-normal tracking-card', body: 'text-lead'},
} as const;

type CardGridProps = {
  cards: CardView[];
  columns?: keyof typeof COLUMNS;
  variant?: keyof typeof VARIANTS;
  /** Design-file icons applied in card order (repeats when shorter); overrides each card's own `icon`. */
  icons?: AssetIconName[];
  className?: string;
  cid?: string;
};

/** Icon + title + body cards. */
export function CardGrid({cards, columns = 3, variant = 'plain', icons = [], className, cid}: CardGridProps) {
  const style = VARIANTS[variant];
  return (
    <ul className={cn('grid gap-6', COLUMNS[columns], className)} {...cidAttrs(cid, 'CardGrid')}>
      {cards.map((card, index) => {
        const asset = icons.length > 0 ? icons[index % icons.length] : undefined;
        return (
          <Card key={card.title} as="li" outlined={style.card.outlined} padding={style.card.padding} className={cn('flex flex-col', style.gap)} cid={itemCid(cid)}>
            {asset ? <AssetIcon name={asset} /> : card.icon ? <Icon name={card.icon} className="text-ink" /> : null}
            <h3 className={cn('text-ink', style.title)}>{card.title}</h3>
            <p className={cn('text-ink-muted', style.body)}>{card.body}</p>
          </Card>
        );
      })}
    </ul>
  );
}
