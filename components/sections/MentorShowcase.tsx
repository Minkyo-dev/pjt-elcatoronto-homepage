'use client';

import {useState} from 'react';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import type {Mentor} from '@/types/mentor';
import {MentorCard} from './MentorCard';
import {MentorProfileDialog} from './MentorProfileDialog';

type MentorShowcaseProps = {
  mentors: Mentor[];
  label: string;
  cid?: string;
  /** Component ID of the profile dialog, which opens outside the section. */
  dialogCid?: string;
};

/** Mentor cards two across (Figma MTR-03) plus the shared profile dialog. */
export function MentorShowcase({mentors, label, cid, dialogCid}: MentorShowcaseProps) {
  const [selected, setSelected] = useState<Mentor | null>(null);
  return (
    <>
      <ul aria-label={label} className="grid gap-6 lg:grid-cols-2" {...cidAttrs(cid, 'MentorGrid')}>
        {mentors.map((mentor) => (
          <li key={mentor.slug}>
            <MentorCard mentor={mentor} onViewProfile={setSelected} cid={itemCid(cid)} />
          </li>
        ))}
      </ul>
      <MentorProfileDialog mentor={selected} onClose={() => setSelected(null)} cid={dialogCid} />
    </>
  );
}
