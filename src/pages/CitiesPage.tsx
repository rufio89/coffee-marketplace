import { CityCard } from '../components/CityCard';
import { cities } from '../data';

export function CitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-coffee-900 sm:text-4xl">
          Browse by City
        </h1>
        <p className="mt-2 text-coffee-500">
          Discover independent coffee roasters in {cities.length} cities across America
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
      </div>
    </div>
  );
}
