import {cidAttrs, itemCid} from '@/lib/utils/cid';

type Step = {title: string; body: string; duration?: string};

/**
 * Vertical timeline: two-digit phase number with a faint rule under it, then title, body, and duration
 * (Figma MSP-05 "Application process · Vertical timeline"). The list itself carries the order for screen readers.
 */
export function StepList({steps, cid}: {steps: Step[]; cid?: string}) {
  return (
    <ol className="flex flex-col gap-6" {...cidAttrs(cid, 'StepList')}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-6" {...cidAttrs(itemCid(cid), 'Step')}>
          <div aria-hidden="true" className="flex w-12 shrink-0 flex-col items-end gap-4">
            <span className="text-xl font-bold tracking-widest text-ink">{String(index + 1).padStart(2, '0')}</span>
            {index < steps.length - 1 ? <span className="h-12 w-px bg-ink/30" /> : null}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <h3 className="text-xl font-bold text-ink">{step.title}</h3>
            <p className="text-ink-muted">{step.body}</p>
            {step.duration ? <p className="text-sm font-semibold text-ink-muted">{step.duration}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
