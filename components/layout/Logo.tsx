import {Link} from '@/lib/i18n/navigation';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';

const SIZES = {md: 'text-2xl', lg: 'text-stat'} as const;

/** Text wordmark "ELCA." until the official logo file is provided (08-branding.md §4). */
export function Logo({
  label,
  tone = 'default',
  size = 'md',
  cid,
}: {
  label: string;
  tone?: 'default' | 'dark';
  size?: keyof typeof SIZES;
  cid?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={label}
      {...cidAttrs(cid, 'Logo')}
      className={cn(
        'inline-flex min-h-11 items-center font-extrabold',
        SIZES[size],
        tone === 'dark' ? 'text-on-dark' : 'text-ink',
      )}
    >
      ELCA.
    </Link>
  );
}
