import { cn } from '../../lib/utils';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full rounded-lg border border-coffee-200 bg-white px-4 py-2 text-sm text-coffee-900 placeholder-coffee-400 transition-colors focus:border-coffee-500 focus:outline-none focus:ring-2 focus:ring-coffee-500/20',
        className
      )}
      {...props}
    />
  );
}
