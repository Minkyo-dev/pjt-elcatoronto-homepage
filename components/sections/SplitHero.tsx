import {Button} from '@/components/ui/Button';
import {ImageFrame} from '@/components/ui/ImageFrame';
import {cidAttrs, subCid} from '@/lib/utils/cid';
import type {ImageView, PageHeroView} from '@/types/common';

type SplitHeroProps = {
  hero: PageHeroView;
  /** Photos stacked on the right: the first wide (400×112), the second taller (400×208). */
  images: ImageView[];
  cid?: string;
};

/**
 * Dark page hero that slides under the floating header: eyebrow, h1, lead, one CTA, and a photo pair (Figma ABT-01).
 * Owns the page's only h1.
 */
export function SplitHero({hero, images, cid}: SplitHeroProps) {
  const [wide, tall] = images;
  return (
    <section aria-labelledby="page-title" className="on-dark -mt-header bg-ink text-on-dark" {...cidAttrs(cid, 'SplitHero')}>
      <div className="container-page flex flex-col gap-10 pt-28 pb-14 lg:min-h-154 lg:flex-row lg:items-center lg:gap-24">
        <div className="flex flex-col items-start gap-6 lg:w-172" {...cidAttrs(subCid(cid, 1), 'HeroCopy')}>
          {hero.eyebrow ? <p className="text-eyebrow font-semibold text-brand">{hero.eyebrow}</p> : null}
          <h1 id="page-title" className="text-display font-extrabold">
            {hero.title}
          </h1>
          <p className="max-w-160 text-lead">{hero.body}</p>
          {hero.cta ? (
            <Button href={hero.cta.href} variant="inverse">
              {hero.cta.label}
            </Button>
          ) : null}
        </div>
        <div className="flex flex-col gap-4 lg:w-100 lg:shrink-0" {...cidAttrs(subCid(cid, 2), 'HeroPhotos')}>
          {wide ? <ImageFrame image={wide} ratio="400/112" sizes="(min-width: 1024px) 25rem, 100vw" eager radius="card-lg" /> : null}
          {tall ? <ImageFrame image={tall} ratio="400/208" sizes="(min-width: 1024px) 25rem, 100vw" eager radius="card-lg" /> : null}
        </div>
      </div>
    </section>
  );
}
