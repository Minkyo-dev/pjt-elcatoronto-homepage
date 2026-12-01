import Image from 'next/image';
import {getInitials} from '@/lib/utils/avatar';
import {cidAttrs, itemCid} from '@/lib/utils/cid';
import type {TeamMember} from '@/types/people';

/**
 * Portrait cards with the name over a dark gradient (Figma ABT-06).
 * Without a photo in Sanity the card shows the member's initials on ink instead.
 */
export function TeamGrid({members, cid}: {members: TeamMember[]; cid?: string}) {
  return (
    <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3" {...cidAttrs(cid, 'TeamGrid')}>
      {members.map((member) => (
        <li
          key={member._id}
          className="relative isolate aspect-[379/360] overflow-hidden rounded-portrait bg-ink text-on-dark"
          {...cidAttrs(itemCid(cid), 'TeamCard')}
        >
          {member.photo ? (
            <Image src={member.photo.url} alt="" fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover" />
          ) : (
            <span aria-hidden="true" className="absolute inset-0 -z-10 flex items-center justify-center pb-16 text-display font-extrabold text-on-dark-muted">
              {getInitials(member.name)}
            </span>
          )}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-transparent via-45% to-ink-strong/86" />
          <div className="absolute inset-x-6 bottom-6 flex flex-col gap-1.5">
            <h3 className="text-h3 font-bold">{member.name}</h3>
            <p>{member.title}</p>
            {member.affiliation ? <p>{member.affiliation}</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
