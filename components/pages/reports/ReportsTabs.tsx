'use client';

import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {AssetIcon} from '@/components/ui/AssetIcon';
import {Button} from '@/components/ui/Button';
import {EmptyState} from '@/components/ui/EmptyState';
import {Tabs} from '@/components/ui/Tabs';
import {cidAttrs, itemCid, subCid} from '@/lib/utils/cid';
import type {Report, ReportKind} from '@/types/misc';

/**
 * Figma "Reports / Type" (RPT-02): type tabs over outlined report rows with a "View PDF" action.
 * `cid` is the enclosing section's ID; the tabs and the report list are labelled as its components.
 */
export function ReportsTabs({reports, cid}: {reports: Report[]; cid?: string}) {
  const t = useTranslations('Reports');
  const [kind, setKind] = useState<ReportKind>('financial');
  const visible = reports.filter((report) => report.kind === kind);
  const fileIcon = <AssetIcon name="file" />;

  return (
    <Tabs
      label={t('tabsLabel')}
      items={[
        {id: 'financial', label: t('financial')},
        {id: 'annual', label: t('annual')},
      ]}
      value={kind}
      onValueChange={(id) => setKind(id as ReportKind)}
      cid={subCid(cid, 1)}
    >
      {visible.length === 0 ? (
        <EmptyState title={t('emptyTitle')} cid={subCid(cid, 2)} />
      ) : (
        <ul className="flex flex-col gap-4" {...cidAttrs(subCid(cid, 2), 'ReportList')}>
          {visible.map((report) => (
            <li
              key={report._id}
              className="flex flex-col gap-4 rounded-media border border-ink bg-surface p-6 sm:flex-row sm:items-center sm:justify-between"
              {...cidAttrs(itemCid(subCid(cid, 2)), 'ReportRow')}
            >
              <div className="flex min-w-0 items-start gap-4">
                <span className="text-h3 font-extrabold text-ink">{report.year}</span>
                <div className="flex w-full max-w-170 min-w-0 flex-col gap-1 sm:w-170">
                  <h3 className="text-lead font-bold text-ink">{report.title}</h3>
                  {report.summary ? <p className="text-ink-muted">{report.summary}</p> : null}
                </div>
              </div>
              {report.file ? (
                <Button href={report.file.url} variant="secondary" shape="rounded" icon={fileIcon}>
                  {t('view')}
                </Button>
              ) : (
                <Button variant="secondary" shape="rounded" disabled icon={fileIcon}>
                  {t('view')}
                  <span className="sr-only"> ({t('unavailable')})</span>
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </Tabs>
  );
}
