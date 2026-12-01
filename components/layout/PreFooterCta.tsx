import Image from 'next/image';
import {Button} from '@/components/ui/Button';
import {cidAttrs} from '@/lib/utils/cid';
import type {CtaBlockView} from '@/types/common';

/** Green call-to-action panel above the footer (Figma GLB-03). The first CTA is outlined, the rest are accent. */
export function PreFooterCta({block}: {block: CtaBlockView}) {
  return (
    <section aria-labelledby="prefooter-title" className="bg-surface p-4 sm:p-6 lg:p-8" {...cidAttrs('GLB-03', 'PreFooterCTA')}>
      <div className="flex items-center justify-between gap-8 rounded-panel bg-brand px-6 py-10 text-ink-strong sm:px-10 lg:py-14 lg:ps-16 lg:pe-10">
        <div className="flex flex-1 flex-col gap-7">
          <div className="flex flex-col gap-3" {...cidAttrs('GLB-03-01', 'CTAText')}>
            <h2 id="prefooter-title" className="text-h2 font-bold text-balance">
              {block.title}
            </h2>
            <p className="text-lead">{block.body}</p>
          </div>
          <div className="flex flex-wrap gap-3" {...cidAttrs('GLB-03-02', 'CTAButtons')}>
            {block.ctas.map((cta, index) => (
              <Button key={cta.href} href={cta.href} variant={index === 0 ? 'secondary' : 'accent'}>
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
          {...cidAttrs('GLB-03-03', 'CTAIllustration')}
        />
      </div>
    </section>
  );
}
