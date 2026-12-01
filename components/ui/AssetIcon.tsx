import Image from 'next/image';
import {cn} from '@/lib/utils/cn';

type IconAsset = {
  src: string;
  /** Intrinsic SVG size in px, as exported from Figma. */
  width: number;
  height: number;
  /** Some Figma icons sit inside a larger box at an offset; keep that placement so they line up. */
  box?: {size: number; left: number; top: number};
};

/** Icons exported from the Figma file (public/icons). Use these instead of redrawing them. */
const ICON_ASSETS = {
  calendar: {src: '/icons/calendar.svg', width: 24, height: 24},
  chevronDown: {src: '/icons/chevron-down.svg', width: 16, height: 16},
  plus: {src: '/icons/plus.svg', width: 20, height: 20},
  minus: {src: '/icons/minus.svg', width: 20, height: 20},
  dot: {src: '/icons/dot.svg', width: 44, height: 44},
  dotCurrent: {src: '/icons/dot-current.svg', width: 44, height: 44},
  statPeople: {src: '/icons/stat-people.svg', width: 50.4, height: 50.4},
  statGrowth: {src: '/icons/stat-growth.svg', width: 50.4, height: 50.4},
  statLocation: {src: '/icons/stat-location.svg', width: 28.8, height: 36, box: {size: 50.4, left: 7.2, top: 3.6}},
  statHeart: {src: '/icons/stat-heart.svg', width: 35.46, height: 33.66, box: {size: 50.4, left: 3.87, top: 4.77}},
  // About ABT-02 icon tiles, exported with their tile area (white background).
  vision: {src: '/icons/vision.svg', width: 56, height: 56},
  mission: {src: '/icons/mission.svg', width: 46, height: 48},
  // Reports RPT-02 "View PDF" (stroke recoloured from the legacy navy to ink).
  file: {src: '/icons/file.svg', width: 16, height: 16},
  // Mentorship MSP-02 offer icons and MSP-04 checklist tick.
  compass: {src: '/icons/offer-compass.svg', width: 24, height: 24},
  book: {src: '/icons/offer-book.svg', width: 24, height: 24},
  people: {src: '/icons/offer-people.svg', width: 24, height: 24},
  award: {src: '/icons/offer-award.svg', width: 24, height: 24},
  check: {src: '/icons/check.svg', width: 24, height: 24},
} satisfies Record<string, IconAsset>;

export type AssetIconName = keyof typeof ICON_ASSETS;

const rem = (px: number) => `${px / 16}rem`;

/** Decorative icon from the design file. Pair it with visible or sr-only text. */
export function AssetIcon({name, className}: {name: AssetIconName; className?: string}) {
  const icon: IconAsset = ICON_ASSETS[name];
  const image = (
    <Image
      src={icon.src}
      alt=""
      width={Math.ceil(icon.width)}
      height={Math.ceil(icon.height)}
      unoptimized
      aria-hidden="true"
      className={cn('block max-w-none', icon.box && 'absolute')}
      style={{width: rem(icon.width), height: rem(icon.height), ...(icon.box && {left: rem(icon.box.left), top: rem(icon.box.top)})}}
    />
  );
  if (!icon.box) return <span className={cn('inline-block shrink-0', className)}>{image}</span>;
  return (
    <span className={cn('relative inline-block shrink-0', className)} style={{width: rem(icon.box.size), height: rem(icon.box.size)}}>
      {image}
    </span>
  );
}
