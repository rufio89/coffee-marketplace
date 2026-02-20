import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterBar } from '../components/FilterBar';
import { ProductGrid } from '../components/ProductGrid';
import { useProductFilters } from '../hooks/useProductFilters';

export function AllProductsPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') ?? '';

  const {
    search,
    setSearch,
    roastLevel,
    setRoastLevel,
    origin,
    setOrigin,
    sort,
    setSort,
    filtered,
    totalCount,
  } = useProductFilters({ initialSearch });

  // Sync URL search param to state when navigating
  useEffect(() => {
    const urlSearch = searchParams.get('search') ?? '';
    if (urlSearch !== search) {
      setSearch(urlSearch);
    }
    // Only run when searchParams change, not when search state changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-coffee-900 sm:text-4xl">All Coffees</h1>
        <p className="mt-2 text-coffee-500">
          Browse and discover specialty coffee from independent roasters
        </p>
      </div>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        roastLevel={roastLevel}
        onRoastLevelChange={setRoastLevel}
        origin={origin}
        onOriginChange={setOrigin}
        sort={sort}
        onSortChange={setSort}
        resultCount={filtered.length}
        totalCount={totalCount}
      />

      <div className="mt-8">
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}
