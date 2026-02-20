import { cn } from '../../lib/utils';
import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        'rounded-lg border border-coffee-200 bg-white px-3 py-2 text-sm text-coffee-900 transition-colors focus:border-coffee-500 focus:outline-none focus:ring-2 focus:ring-coffee-500/20',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
