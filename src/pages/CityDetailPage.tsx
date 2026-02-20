import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft } from 'lucide-react';
import { RoasterCard } from '../components/RoasterCard';
import { handleImageError } from '../lib/utils';
import { getCityById, getRoastersByCity } from '../data';

export function CityDetailPage() {
  const { cityId } = useParams<{ cityId: string }>();
  const city = cityId ? getCityById(cityId) : undefined;
  const roasters = cityId ? getRoastersByCity(cityId) : [];

  if (!city) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-coffee-900">City not found</h1>
        <Link to="/cities" className="mt-4 inline-block text-coffee-600 hover:text-coffee-800">
          Back to Cities
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* City hero */}
      <div className="relative h-64 overflow-hidden sm:h-80">
        <img src={city.imageUrl} alt={city.name} className="h-full w-full object-cover" onError={(e) => handleImageError(e, city.name, 'city')} />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-coffee-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="mx-auto max-w-7xl">
            <Link
              to="/cities"
              className="mb-3 inline-flex items-center gap-1 text-sm text-cream-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              All Cities
            </Link>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              {city.name}, {city.state}
            </h1>
            <div className="mt-2 flex items-center gap-1 text-cream-200">
              <MapPin className="h-4 w-4" />
              <span>
                {roasters.length} roaster{roasters.length !== 1 ? 's' : ''} &middot;{' '}
                {city.region}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="mb-8 max-w-2xl text-coffee-600 leading-relaxed">{city.description}</p>

        <h2 className="mb-6 text-xl font-semibold text-coffee-900">
          Roasters in {city.name}
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roasters.map((roaster) => (
            <RoasterCard key={roaster.id} roaster={roaster} />
          ))}
        </div>
      </div>
    </div>
  );
}
