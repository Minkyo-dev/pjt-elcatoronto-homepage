import type {ComponentProps} from 'react';
import {cn} from '@/lib/utils/cn';

const fieldClass =
  'w-full rounded-media border border-border-strong bg-surface px-3 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-ink aria-[invalid=true]:border-danger';

/** Bottom rule only, on a dark background (Figma footer newsletter field). */
const underlineClass =
  'h-11.25 w-full border-b border-on-dark-field bg-transparent p-3 text-sm/[1.3125rem] text-on-dark placeholder:text-on-dark-muted transition-colors duration-150 hover:border-on-dark aria-[invalid=true]:border-danger-on-dark';

/** Bottom rule only, on white (Figma DON-05 donor details). */
const underlineLightClass =
  'h-11 w-full border-b border-ink bg-transparent p-3 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-ink-strong aria-[invalid=true]:border-danger';

/** Thin bottom rule with no side padding (Figma EVT-08 and Contact forms). */
const lineClass =
  'w-full border-b border-ink bg-transparent py-1 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-ink-strong aria-[invalid=true]:border-danger';

const variantClass = {
  boxed: cn(fieldClass, 'min-h-11 py-2'),
  underline: underlineLightClass,
  'underline-dark': underlineClass,
  line: cn(lineClass, 'h-8'),
} as const;

type InputProps = ComponentProps<'input'> & {variant?: keyof typeof variantClass};

export function Input({className, variant = 'boxed', ...props}: InputProps) {
  return <input {...props} className={cn(variantClass[variant], className)} />;
}

type FieldVariant = 'boxed' | 'line';

export function Textarea({className, rows = 5, variant = 'boxed', ...props}: ComponentProps<'textarea'> & {variant?: FieldVariant}) {
  return <textarea rows={rows} {...props} className={cn(variant === 'boxed' ? cn(fieldClass, 'py-2.5') : cn(lineClass, 'h-31.5 resize-y p-3'), className)} />;
}

/**
 * Line variant: the Figma chevron (public/icons/chevron-select.svg) replaces the native arrow (CON-03).
 * Pass `data-placeholder` while nothing is chosen to grey the "Select an option" text (EVT-08).
 */
const selectLineClass = cn(
  lineClass,
  "h-8 appearance-none bg-[url('/icons/chevron-select.svg')] bg-[length:1.25rem] bg-[position:right_center] bg-no-repeat pe-7 data-[placeholder=true]:text-ink-muted",
);

export function Select({className, variant = 'boxed', ...props}: ComponentProps<'select'> & {variant?: FieldVariant; 'data-placeholder'?: boolean}) {
  return <select {...props} className={cn(variant === 'boxed' ? cn(fieldClass, 'min-h-11 py-2') : selectLineClass, className)} />;
}
