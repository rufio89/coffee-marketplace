import { useState, useMemo } from 'react';
import { products } from '../data';
import type { Product, RoastLevel } from '../types';

export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

interface UseProductFiltersOptions {
  initialSearch?: string;
}

export function useProductFilters(options: UseProductFiltersOptions = {}) {
  const [search, setSearch] = useState(options.initialSearch ?? '');
  const [roastLevel, setRoastLevel] = useState<RoastLevel | ''>('');
  const [origin, setOrigin] = useState('');
  const [sort, setSort] = useState<SortOption>('name-asc');

  const filtered = useMemo(() => {
    let result: Product[] = [...products];

    // Search
    const q = search.toLowerCase().trim();
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.flavorNotes.some((n) => n.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Roast level filter
    if (roastLevel) {
      result = result.filter((p) => p.roastLevel === roastLevel);
    }

    // Origin filter
    if (origin) {
      result = result.filter((p) => p.origin === origin);
    }

    // Sort
    result.sort((a, b) => {
      switch (sort) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'price-asc':
          return a.priceInCents - b.priceInCents;
        case 'price-desc':
          return b.priceInCents - a.priceInCents;
        default:
          return 0;
      }
    });

    return result;
  }, [search, roastLevel, origin, sort]);

  return {
    search,
    setSearch,
    roastLevel,
    setRoastLevel,
    origin,
    setOrigin,
    sort,
    setSort,
    filtered,
    totalCount: products.length,
  };
}
