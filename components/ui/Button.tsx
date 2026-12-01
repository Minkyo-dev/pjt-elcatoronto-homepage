import type {ComponentProps, ReactNode} from 'react';
import {Link} from '@/lib/i18n/navigation';
import {cidAttrs} from '@/lib/utils/cid';
import {cn} from '@/lib/utils/cn';

/**
 * Figma "Button / Unified": Primary = dark, Secondary = white with a dark outline, Accent = ELCA green.
 * `inverse` / `on-dark` sit on dark or photo backgrounds, `ghost` is a text-only action.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'inverse' | 'on-dark';
export type ButtonSize = 'md' | 'lg';
/** `pill` is "Button / Unified"; `rounded` (6px) is the row action in Figma RPT-02. */
export type ButtonShape = 'pill' | 'rounded';

const shapeClasses: Record<ButtonShape, string> = {
  pill: 'rounded-button',
  rounded: 'rounded-control',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-on-dark hover:bg-ink-strong',
  secondary: 'border border-ink bg-surface text-ink hover:bg-line',
  accent: 'bg-brand text-ink hover:bg-brand/80',
  ghost: 'text-ink hover:bg-line',
  inverse: 'bg-surface text-ink hover:bg-line',
  'on-dark': 'border border-on-dark text-on-dark hover:bg-on-dark hover:text-ink',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-sm/5',
  lg: 'min-h-12 px-6 text-base',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  className,
}: {variant?: ButtonVariant; size?: ButtonSize; shape?: ButtonShape; className?: string} = {}): string {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-center font-semibold transition-colors duration-150',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    shapeClasses[shape],
    className,
  );
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  className?: string;
  /** Design-review component ID (lib/utils/cid.ts). */
  cid?: string;
  children: ReactNode;
};

type NativeButtonProps = BaseProps & Omit<ComponentProps<'button'>, keyof BaseProps> & {href?: undefined};
type LinkButtonProps = BaseProps & Omit<ComponentProps<'a'>, keyof BaseProps | 'href'> & {href: string};

/** Renders a locale-aware Link for internal paths, <a> for anchors/mailto/external URLs, otherwise <button>. */
export function Button(props: NativeButtonProps | LinkButtonProps) {
  const {variant, size, shape, icon, iconPosition = 'end', className, cid, children, ...rest} = props;
  const classes = buttonClasses({variant, size, shape, className});
  const cidProps = cidAttrs(cid, 'Button');
  const content = (
    <>
      {icon && iconPosition === 'start' ? icon : null}
      <span>{children}</span>
      {icon && iconPosition === 'end' ? icon : null}
    </>
  );

  if (typeof rest.href === 'string') {
    const {href, ...anchorProps} = rest as Omit<LinkButtonProps, keyof BaseProps>;
    if (isExternalHref(href)) {
      return (
        <a href={href} className={classes} {...cidProps} {...anchorProps} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    if (href.startsWith('#') || href.startsWith('mailto:')) {
      return (
        <a href={href} className={classes} {...cidProps} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...cidProps} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const {type = 'button', ...buttonProps} = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type={type} className={classes} {...cidProps} {...buttonProps}>
      {content}
    </button>
  );
}
