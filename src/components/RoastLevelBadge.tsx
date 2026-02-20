import type { RoastLevel } from '../types';
import { cn } from '../lib/utils';

interface RoastLevelBadgeProps {
  level: RoastLevel;
  className?: string;
}

const levelConfig: Record<RoastLevel, { label: string; bg: string; text: string }> = {
  light: { label: 'Light', bg: 'bg-amber-100', text: 'text-amber-800' },
  'medium-light': { label: 'Med-Light', bg: 'bg-amber-200', text: 'text-amber-900' },
  medium: { label: 'Medium', bg: 'bg-coffee-200', text: 'text-coffee-800' },
  'medium-dark': { label: 'Med-Dark', bg: 'bg-coffee-400', text: 'text-white' },
  dark: { label: 'Dark', bg: 'bg-coffee-800', text: 'text-coffee-100' },
};

export function RoastLevelBadge({ level, className }: RoastLevelBadgeProps) {
  const config = levelConfig[level];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        config.bg,
        config.text,
        className
      )}
    >
      {config.label}
    </span>
  );
}
