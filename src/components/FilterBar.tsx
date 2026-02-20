import { Select } from './ui/Select';
import { SearchBar } from './SearchBar';
import { getUniqueOrigins } from '../data';
import type { RoastLevel } from '../types';
import type { SortOption } from '../hooks/useProductFilters';

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  roastLevel: RoastLevel | '';
  onRoastLevelChange: (value: RoastLevel | '') => void;
  origin: string;
  onOriginChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  resultCount: number;
  totalCount: number;
}

const roastLevels: { value: RoastLevel | ''; label: string }[] = [
  { value: '', label: 'All Roast Levels' },
  { value: 'light', label: 'Light' },
  { value: 'medium-light', label: 'Medium-Light' },
  { value: 'medium', label: 'Medium' },
  { value: 'medium-dark', label: 'Medium-Dark' },
  { value: 'dark', label: 'Dark' },
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'price-asc', label: 'Price (Low-High)' },
  { value: 'price-desc', label: 'Price (High-Low)' },
];

export function FilterBar({
  search,
  onSearchChange,
  roastLevel,
  onRoastLevelChange,
  origin,
  onOriginChange,
  sort,
  onSortChange,
  resultCount,
  totalCount,
}: FilterBarProps) {
  const origins = getUniqueOrigins();

  return (
    <div className="space-y-4">
      <SearchBar value={search} onChange={onSearchChange} />
      <div className="flex flex-wrap items-center gap-3">
        <Select
          value={roastLevel}
          onChange={(e) => onRoastLevelChange(e.target.value as RoastLevel | '')}
        >
          {roastLevels.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>

        <Select value={origin} onChange={(e) => onOriginChange(e.target.value)}>
          <option value="">All Origins</option>
          {origins.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </Select>

        <Select value={sort} onChange={(e) => onSortChange(e.target.value as SortOption)}>
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>

        <span className="ml-auto text-sm text-coffee-400">
          {resultCount} of {totalCount} coffees
        </span>
      </div>
    </div>
  );
}
