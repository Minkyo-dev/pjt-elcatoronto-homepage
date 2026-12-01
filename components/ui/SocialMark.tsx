import {cn} from '@/lib/utils/cn';

// lucide-react 1.x ships no brand icons; lettermarks stand in until the designer supplies official marks.
const MARKS = {facebook: 'f', linkedin: 'in'} as const;

/** `size`: 'md' 36px (footer) or 'sm' 32px (Figma CON-02). */
export function SocialMark({network, size = 'md', className}: {network: keyof typeof MARKS; size?: 'sm' | 'md'; className?: string}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border border-current font-heading text-sm font-bold',
        size === 'sm' ? 'size-8' : 'size-9',
        className,
      )}
    >
      {MARKS[network]}
    </span>
  );
}
