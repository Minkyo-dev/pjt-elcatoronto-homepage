'use client';

import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {Container} from '@/components/layout/Container';
import {AssetIcon} from '@/components/ui/AssetIcon';
import {Button} from '@/components/ui/Button';
import {cidAttrs, itemCid, subCid} from '@/lib/utils/cid';
import type {HeroSlideView} from '@/types/pages';

/**
 * Full-bleed photo carousel under the floating header (Figma HOM-01, 1440×608).
 * Slides change only from the dots: the design has no pause control, so there is no autoplay (WCAG 2.2.2).
 * With several CTAs the first is outlined white and the last is dark; a single CTA is dark.
 */
export function HeroCarousel({slides, cid}: {slides: HeroSlideView[]; cid?: string}) {
  const t = useTranslations('Carousel');
  const [index, setIndex] = useState(0);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t('label')}
      className="on-dark relative isolate -mt-header overflow-hidden bg-ink text-on-dark"
      {...cidAttrs(cid, 'HeroCarousel')}
    >
      <div aria-live="polite" {...cidAttrs(subCid(cid, 1), 'Slides')}>
        {slides.map((slide, slideIndex) => (
          <div
            key={slide.key}
            role="group"
            aria-roledescription="slide"
            aria-label={t('slideLabel', {index: slideIndex + 1, total: slides.length})}
            hidden={slideIndex !== index}
            className="relative"
            {...cidAttrs(itemCid(subCid(cid, 1)), 'Slide')}
          >
            <Image
              src={slide.media.image.url}
              alt=""
              fill
              sizes="100vw"
              loading={slideIndex === 0 ? 'eager' : 'lazy'}
              fetchPriority={slideIndex === 0 ? 'high' : undefined}
              className="-z-10 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-overlay" />
            {/* Desktop: copy pinned 184px from the top like the Figma frame (centering put it 5px lower). */}
            <Container className="flex min-h-140 flex-col justify-center gap-5 pt-header pb-24 lg:h-152 lg:min-h-0 lg:justify-start lg:pt-46 lg:pb-0">
              {slide.eyebrow ? (
                <p className="text-eyebrow font-semibold text-brand" {...cidAttrs(subCid(cid, 2), 'SlideEyebrow')}>
                  {slide.eyebrow}
                </p>
              ) : null}
              <h2 className="max-w-heading text-display font-extrabold" {...cidAttrs(subCid(cid, 4), 'SlideTitle')}>
                {slide.title}
              </h2>
              <p className="max-w-body text-lead" {...cidAttrs(subCid(cid, 5), 'SlideBody')}>
                {slide.body}
              </p>
              <div className="flex flex-wrap gap-3" {...cidAttrs(subCid(cid, 6), 'SlideCTAs')}>
                {slide.ctas.map((cta, ctaIndex) => (
                  <Button
                    key={cta.href}
                    href={cta.href}
                    variant={ctaIndex < slide.ctas.length - 1 ? 'secondary' : 'primary'}
                  >
                    {cta.label}
                  </Button>
                ))}
              </div>
            </Container>
          </div>
        ))}
      </div>

      {slides.length > 1 ? (
        <div className="absolute inset-x-0 bottom-8 flex justify-center gap-3" {...cidAttrs(subCid(cid, 10), 'SlideIndicators')}>
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.key}
              type="button"
              onClick={() => setIndex(slideIndex)}
              aria-label={t('goTo', {index: slideIndex + 1})}
              aria-current={slideIndex === index ? 'true' : undefined}
              className="flex rounded-full"
              {...cidAttrs(itemCid(subCid(cid, 10)), 'SlideIndicator')}
            >
              <AssetIcon name={slideIndex === index ? 'dotCurrent' : 'dot'} />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
