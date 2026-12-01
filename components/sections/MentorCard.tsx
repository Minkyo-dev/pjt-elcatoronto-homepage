import {useTranslations} from 'next-intl';
import {Avatar} from '@/components/ui/Avatar';
import {cidAttrs} from '@/lib/utils/cid';
import type {Mentor} from '@/types/mentor';

type MentorCardProps = {mentor: Mentor; onViewProfile: (mentor: Mentor) => void; cid?: string};

/**
 * Figma "Mentor card / Directory" (MTR-03): initials, name, a grey chip with company and job, then detail lines.
 * The name opens the profile dialog. No photo or rating (spec D5). Render inside a client component.
 */
export function MentorCard({mentor, onViewProfile, cid}: MentorCardProps) {
  const t = useTranslations('Mentors');
  const job = [mentor.company, mentor.jobTitle].filter(Boolean).join(', ');
  return (
    <article className="flex h-full flex-col gap-3 rounded-card border border-ink bg-surface p-6" {...cidAttrs(cid, 'MentorCard')}>
      <div className="flex items-center gap-4">
        <Avatar name={mentor.name} size="lg" tone="ink" />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
          <h3 className="text-h3/7.5 font-bold text-ink">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={t('viewProfileNamed', {name: mentor.name})}
              onClick={() => onViewProfile(mentor)}
              className="text-start underline-offset-4 hover:underline"
            >
              {mentor.name}
            </button>
          </h3>
          {job ? <p className="rounded-control bg-surface-muted px-2.5 py-1.5 text-sm font-medium break-words text-ink">{job}</p> : null}
        </div>
      </div>
      {mentor.location ? <p className="text-ink-muted">• {mentor.location}</p> : null}
      {mentor.expertise?.length ? (
        <p className="text-ink-muted">
          <strong className="font-bold">{t('mentoring')}</strong> {mentor.expertise.join(' · ')}
        </p>
      ) : null}
    </article>
  );
}
