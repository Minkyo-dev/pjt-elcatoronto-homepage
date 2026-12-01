import {Avatar} from '@/components/ui/Avatar';
import {Card} from '@/components/ui/Card';
import {cn} from '@/lib/utils/cn';
import type {Testimonial} from '@/types/people';

type TestimonialCardProps = {
  testimonial: Testimonial;
  /** 'md' 25px corners (Figma HOM-08), 'sm' 8px corners (Figma MSP-08). */
  size?: 'sm' | 'md';
  cid?: string;
};

/**
 * Outlined quote card with an initials avatar.
 * 'sm' (MSP-08) draws its ink outline as an inset ring: Figma's stroke there takes no layout space, and a real
 * border would narrow the quote by 2px and change its line breaks.
 */
export function TestimonialCard({testimonial, size = 'md', cid}: TestimonialCardProps) {
  const small = size === 'sm';
  return (
    <Card
      as="figure"
      outlined={!small}
      size={size}
      className={cn('flex h-full min-h-81 flex-col justify-between gap-6', small && 'ring-1 ring-ink ring-inset')}
      cid={cid}
      cidName="TestimonialCard"
    >
      <blockquote className="text-lead text-ink-muted">“{testimonial.quote}”</blockquote>
      <figcaption className="flex items-center gap-3">
        <Avatar name={testimonial.name} tone={small ? 'ink' : 'strong'} />
        <div className="min-w-0">
          <p className="font-semibold text-ink">{testimonial.name}</p>
          {testimonial.context ? <p className="text-sm text-ink-muted">{testimonial.context}</p> : null}
        </div>
      </figcaption>
    </Card>
  );
}
