import {Button} from '@/components/ui/Button';
import {ImageFrame} from '@/components/ui/ImageFrame';
import {cidAttrs, subCid} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import type {ImageView, PageHeroView} from '@/types/common';

const PHOTO_SHAPES = {
  landscape: {ratio: '400/360', radius: 'panel'},
  'landscape-short': {ratio: '400/336', radius: 'panel'},
  square: {ratio: '1/1', radius: 'photo'},
} as const;

type SplitHeroProps = {
  hero: PageHeroView;
  /**
   * Photos on the right. Two: stacked wide (400×112) and taller (400×208) (Figma ABT-01).
   * One: a single photo, shaped by `photoShape`. None: the copy spans the container (Figma RPT-01).
   */
  images?: ImageView[];
  /** Single photo: 400×360 (MSP-01, DON-01) or 400×336 (Contact) with 24px corners, or 'square' 400×400 with 32px corners (MTR-01). */
  photoShape?: keyof typeof PHOTO_SHAPES;
  cid?: string;
};

/**
 * Dark page hero that slides under the floating header: eyebrow, h1, lead, optional CTA, and an optional photo pair.
 * Owns the page's only h1.
 */
export function SplitHero({hero, images = [], photoShape = 'landscape', cid}: SplitHeroProps) {
  const [first, second] = images;
  const hasPhotos = images.length > 0;
  const sizes = '(min-width: 1024px) 25rem, 100vw';
  return (
    <section aria-labelledby="page-title" className="on-dark -mt-header bg-ink text-on-dark" {...cidAttrs(cid, 'SplitHero')}>
      <div className="container-page flex flex-col gap-10 pt-28 pb-14 lg:min-h-154 lg:flex-row lg:items-center lg:gap-24">
        <div className={cn('flex flex-col items-start gap-6', hasPhotos ? 'lg:w-172' : 'lg:flex-1')} {...cidAttrs(subCid(cid, 1), 'HeroCopy')}>
          {hero.eyebrow ? <p className="text-eyebrow font-semibold text-brand">{hero.eyebrow}</p> : null}
          <h1 id="page-title" className="text-display font-extrabold">
            {hero.title}
          </h1>
          {/* pre-line keeps line breaks written into the copy (Figma breaks some leads by hand). */}
          {/* The About photo pair has a 640px lead; single-photo heroes let it fill the 688px copy column. */}
          <p className={cn('text-lead whitespace-pre-line', second && 'max-w-160')}>{hero.body}</p>
          {hero.cta ? (
            <Button href={hero.cta.href} variant="inverse">
              {hero.cta.label}
            </Button>
          ) : null}
        </div>
        {hasPhotos ? (
          <div className="flex flex-col gap-4 lg:w-100 lg:shrink-0" {...cidAttrs(subCid(cid, 2), 'HeroPhotos')}>
            {second ? (
              <>
                <ImageFrame image={first} ratio="400/112" sizes={sizes} eager radius="card-lg" />
                <ImageFrame image={second} ratio="400/208" sizes={sizes} eager radius="card-lg" />
              </>
            ) : (
              <ImageFrame image={first} ratio={PHOTO_SHAPES[photoShape].ratio} sizes={sizes} eager radius={PHOTO_SHAPES[photoShape].radius} />
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
