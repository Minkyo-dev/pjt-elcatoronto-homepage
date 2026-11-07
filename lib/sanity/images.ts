import type {ImageAsset, Localized} from '@/types/common';

type FetchedImage = Omit<ImageAsset, 'alt'> & {alt?: Localized};

/** Sanity alt text is optional; fall back to a related label (e.g. the post title) or '' (decorative). */
export function withAlt(image: FetchedImage, fallback?: Localized): ImageAsset;
export function withAlt(image: FetchedImage | undefined, fallback?: Localized): ImageAsset | undefined;
export function withAlt(image: FetchedImage | undefined, fallback: Localized = {en: ''}): ImageAsset | undefined {
  if (!image?.url) return undefined;
  return {...image, alt: image.alt ?? fallback};
}
