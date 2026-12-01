import Image from 'next/image';
import {Button, type ButtonVariant} from '@/components/ui/Button';
import {cidAttrs, subCid} from '@/lib/utils/cid';
import type {CtaBlockView} from '@/types/common';

type CtaPanelProps = {
  /** Section id; the heading gets `${id}-title`. */
  id: string;
  block: CtaBlockView;
  /** Button variant per CTA, in order. Default: first outlined, the rest accent (home pre-footer). */
  variants?: ButtonVariant[];
  cid?: string;
};

const DEFAULT_VARIANTS: ButtonVariant[] = ['secondary', 'accent'];

/**
 * Green call-to-action panel that closes a page, right above the footer (Figma GLB-03, ABT-09).
 * Each page renders its own: the site-wide block from siteSettings, or a page-specific one.
 */
export function CtaPanel({id, block, variants = DEFAULT_VARIANTS, cid}: CtaPanelProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="bg-surface p-4 sm:p-6 lg:p-8" {...cidAttrs(cid, 'CtaPanel')}>
      {/* At 1440 the text column is exactly 912px next to the 360px illustration (Figma: no gap). */}
      <div className="flex items-center justify-between gap-8 rounded-panel bg-brand lg:gap-0 px-6 py-10 text-ink-strong sm:px-10 lg:py-14 lg:ps-16 lg:pe-10">
        <div className="flex flex-1 flex-col gap-7">
          <div className="flex flex-col gap-3" {...cidAttrs(subCid(cid, 1), 'CTAText')}>
            <h2 id={headingId} className="text-h2/12 font-bold tracking-normal text-balance">
              {block.title}
            </h2>
            <p className="text-lead whitespace-pre-line">{block.body}</p>
          </div>
          <div className="flex flex-wrap gap-3" {...cidAttrs(subCid(cid, 2), 'CTAButtons')}>
            {block.ctas.map((cta, index) => (
              <Button key={cta.href} href={cta.href} variant={variants[Math.min(index, variants.length - 1)]}>
                {cta.label}
              </Button>
            ))}
          </div>
        </div>
        <Image
          src="/images/illustrations/conversation-cards.svg"
          alt=""
          width={360}
          height={260}
          unoptimized
          className="hidden h-65 w-90 shrink-0 lg:block"
          {...cidAttrs(subCid(cid, 3), 'CTAIllustration')}
        />
      </div>
    </section>
  );
}
