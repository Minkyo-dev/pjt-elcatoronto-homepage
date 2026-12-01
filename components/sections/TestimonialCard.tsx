import {Avatar} from '@/components/ui/Avatar';
import {Card} from '@/components/ui/Card';
import type {Testimonial} from '@/types/people';

/** Outlined quote card with an initials avatar (Figma HOM-08). */
export function TestimonialCard({testimonial, cid}: {testimonial: Testimonial; cid?: string}) {
  return (
    <Card as="figure" outlined className="flex h-full min-h-81 flex-col justify-between gap-6" cid={cid} cidName="TestimonialCard">
      <blockquote className="text-lead text-ink-muted">“{testimonial.quote}”</blockquote>
      <figcaption className="flex items-center gap-3">
        <Avatar name={testimonial.name} />
        <div className="min-w-0">
          <p className="font-semibold text-ink">{testimonial.name}</p>
          {testimonial.context ? <p className="text-sm text-ink-muted">{testimonial.context}</p> : null}
        </div>
      </figcaption>
    </Card>
  );
}
