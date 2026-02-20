import { Search } from 'lucide-react';
import { cn } from '../lib/utils';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  size?: 'sm' | 'lg';
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search coffees, roasters, or origins...',
  className,
  size = 'sm',
}: SearchBarProps) {
  return (
    <div className={cn('relative', className)}>
      <Search
        className={cn(
          'absolute left-3 top-1/2 -translate-y-1/2 text-coffee-400',
          size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'
        )}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full rounded-lg border border-coffee-200 bg-white text-coffee-900 placeholder-coffee-400 transition-colors focus:border-coffee-500 focus:outline-none focus:ring-2 focus:ring-coffee-500/20',
          size === 'lg' ? 'py-3 pl-11 pr-4 text-base' : 'py-2 pl-9 pr-4 text-sm'
        )}
      />
    </div>
  );
}
