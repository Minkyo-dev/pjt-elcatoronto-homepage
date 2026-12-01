import {Section} from '@/components/layout/Section';
import {Button} from '@/components/ui/Button';
import {cidAttrs, subCid} from '@/lib/utils/cid';
import type {CtaBlockView} from '@/types/common';

/** White call-to-action row: 40px title and 18px body on the left, buttons on the right (Figma MTR-04). */
export function CTASection({id, block, cid}: {id: string; block: CtaBlockView; cid?: string}) {
  const headingId = `${id}-title`;
  return (
    <Section id={id} labelledBy={headingId} cid={cid}>
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-heading flex-col gap-3" {...cidAttrs(subCid(cid, 1), 'CTAText')}>
          <h2 id={headingId} className="text-h2 font-bold text-balance text-ink">
            {block.title}
          </h2>
          <p className="max-w-177 text-lead text-ink-muted">{block.body}</p>
        </div>
        <div className="flex flex-wrap gap-3" {...cidAttrs(subCid(cid, 2), 'CTAButtons')}>
          {block.ctas.map((cta, index) => (
            <Button key={cta.href} href={cta.href} variant={index === 0 ? 'primary' : 'secondary'}>
              {cta.label}
            </Button>
          ))}
        </div>
      </div>
    </Section>
  );
}
