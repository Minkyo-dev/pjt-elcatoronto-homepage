import Image from 'next/image';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';
import type {ImageView} from '@/types/common';

const RATIOS = {
  '3/2': 'aspect-3/2',
  '16/9': 'aspect-video',
  '1/1': 'aspect-square',
  '4/3': 'aspect-4/3',
  /** About hero photo pair (Figma ABT-01). */
  '400/112': 'aspect-[400/112]',
  '400/208': 'aspect-[400/208]',
  /** Single hero photo (Figma MSP-01, DON-01; Contact hero). */
  '400/360': 'aspect-[400/360]',
  '400/336': 'aspect-[400/336]',
  /** Contact photo under the email and location (Figma CON-02). */
  '752/300': 'aspect-[752/300]',
} as const;

const RADII = {none: '', media: 'rounded-media', panel: 'rounded-panel', card: 'rounded-card', 'card-lg': 'rounded-card-lg', photo: 'rounded-photo'} as const;

type ImageFrameProps = {
  image: ImageView;
  ratio?: keyof typeof RATIOS;
  sizes: string;
  /** Load immediately with high priority (above-the-fold images only). */
  eager?: boolean;
  /** Corner radius: 'media' 8px (default), 'panel' 24px, 'card' 25px, 'card-lg' 28px, 'photo' 32px, 'none'. */
  radius?: keyof typeof RADII;
  className?: string;
  /** Wrapper element; use 'span' inside phrasing-only parents such as <button>. */
  as?: 'div' | 'span';
  cid?: string;
};

/** Fixed aspect-ratio box so images never shift layout. */
export function ImageFrame({image, ratio = '3/2', sizes, eager, radius = 'media', className, as = 'div', cid}: ImageFrameProps) {
  const Wrapper = as;
  return (
    <Wrapper
      className={cn(as === 'span' && 'block', 'relative overflow-hidden bg-line', RATIOS[ratio], RADII[radius], className)}
      {...cidAttrs(cid, 'ImageFrame')}
    >
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        className="object-cover"
      />
    </Wrapper>
  );
}
