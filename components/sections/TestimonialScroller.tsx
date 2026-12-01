import {Scroller} from '@/components/ui/Scroller';
import {itemCid} from '@/lib/utils/cid';
import type {Testimonial} from '@/types/people';
import {TestimonialCard} from './TestimonialCard';

type TestimonialScrollerProps = {testimonials: Testimonial[]; label: string; controls?: 'top' | 'sides'; cid?: string};

export function TestimonialScroller({testimonials, label, controls, cid}: TestimonialScrollerProps) {
  return (
    <Scroller
      label={label}
      controls={controls}
      cid={cid}
      items={testimonials.map((testimonial) => ({key: testimonial._id, node: <TestimonialCard testimonial={testimonial} cid={itemCid(cid)} />}))}
    />
  );
}
