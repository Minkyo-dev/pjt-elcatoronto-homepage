import {AssetIcon, type AssetIconName} from '@/components/ui/AssetIcon';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import type {Stat} from '@/types/misc';

/** Centered stat items: icon, label, large value (Figma HOM-04). `icons` are applied in stat order. */
export function StatGrid({stats, icons = [], cid}: {stats: Stat[]; icons?: AssetIconName[]; cid?: string}) {
  return (
    <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4" {...cidAttrs(cid, 'StatGrid')}>
      {stats.map((stat, index) => {
        const icon = icons[index % (icons.length || 1)];
        return (
          <div key={stat._id} className="flex flex-col items-center gap-2 rounded-card p-6 text-center" {...cidAttrs(itemCid(cid), 'Stat')}>
            <dt className="flex flex-col items-center gap-2 text-sm font-medium text-ink">
              {icon ? <AssetIcon name={icon} /> : null}
              {stat.label}
            </dt>
            <dd className="text-stat font-extrabold text-ink">{stat.value}</dd>
            {stat.description ? <dd className="text-sm text-ink-muted">{stat.description}</dd> : null}
          </div>
        );
      })}
    </dl>
  );
}
