import {cidAttrs} from '@/lib/utils/cid';

type SplitIntroProps = {
  /** id of the h2 — pass the same value to Section's `labelledBy`. */
  id: string;
  title: string;
  body: string;
  cid?: string;
};

/** Section title on the left (500px) and a lead paragraph on the right, vertically centered (Figma ABT-02). */
export function SplitIntro({id, title, body, cid}: SplitIntroProps) {
  return (
    <div className="flex flex-col gap-5 lg:min-h-35 lg:flex-row lg:items-center lg:gap-26" {...cidAttrs(cid, 'SplitIntro')}>
      <h2 id={id} className="text-h2 font-bold text-balance text-ink lg:w-125 lg:shrink-0">
        {title}
      </h2>
      <p className="flex-1 text-lead text-ink-muted">{body}</p>
    </div>
  );
}
