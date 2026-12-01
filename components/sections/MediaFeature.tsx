import {ImageFrame} from '@/components/ui/ImageFrame';
import {cidAttrs, subCid} from '@/lib/utils/cid';
import type {ImageView} from '@/types/common';

type MediaFeatureProps = {
  /** id of the h2 — pass the same value to Section's `labelledBy`. */
  id: string;
  title: string;
  body: string;
  image: ImageView;
  cid?: string;
};

/** 16:9 image (480px) beside a title and lead paragraph, vertically centered (Figma HOM-03). */
export function MediaFeature({id, title, body, image, cid}: MediaFeatureProps) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16" {...cidAttrs(cid, 'MediaFeature')}>
      <ImageFrame image={image} ratio="16/9" sizes="(min-width: 1024px) 30rem, 100vw" className="lg:w-120 lg:shrink-0" cid={subCid(cid, 1)} />
      <div className="flex flex-1 flex-col gap-5" {...cidAttrs(subCid(cid, 2), 'MediaFeatureText')}>
        <h2 id={id} className="text-h2 font-bold text-balance text-ink">
          {title}
        </h2>
        <p className="text-lead text-ink-muted">{body}</p>
      </div>
    </div>
  );
}
