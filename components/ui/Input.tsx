import type {ComponentProps} from 'react';
import {cn} from '@/lib/utils/cn';

const fieldClass =
  'w-full rounded-media border border-border-strong bg-surface px-3 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-ink aria-[invalid=true]:border-danger';

/** Bottom rule only, on a dark background (Figma footer newsletter field). */
const underlineClass =
  'h-11.25 w-full border-b border-on-dark-field bg-transparent p-3 text-sm/[1.3125rem] text-on-dark placeholder:text-on-dark-muted transition-colors duration-150 hover:border-on-dark aria-[invalid=true]:border-danger-on-dark';

type InputProps = ComponentProps<'input'> & {variant?: 'boxed' | 'underline-dark'};

export function Input({className, variant = 'boxed', ...props}: InputProps) {
  return <input {...props} className={cn(variant === 'boxed' ? cn(fieldClass, 'min-h-11 py-2') : underlineClass, className)} />;
}

export function Textarea({className, rows = 5, ...props}: ComponentProps<'textarea'>) {
  return <textarea rows={rows} {...props} className={cn(fieldClass, 'py-2.5', className)} />;
}

export function Select({className, ...props}: ComponentProps<'select'>) {
  return <select {...props} className={cn(fieldClass, 'min-h-11 py-2', className)} />;
}
