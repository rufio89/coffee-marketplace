import { cn } from '../../lib/utils';
import type { HTMLAttributes } from 'react';

type BadgeVariant = 'default' | 'coffee' | 'light' | 'medium' | 'dark';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-coffee-100 text-coffee-700',
  coffee: 'bg-coffee-700 text-white',
  light: 'bg-amber-100 text-amber-800',
  medium: 'bg-coffee-200 text-coffee-800',
  dark: 'bg-coffee-800 text-coffee-100',
};

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
