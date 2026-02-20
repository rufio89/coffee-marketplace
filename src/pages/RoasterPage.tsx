import { useParams, Link } from 'react-router-dom';
import { MapPin, Globe, ArrowLeft, Star, Calendar } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { handleImageError } from '../lib/utils';
import { getRoasterById, getCityById, getProductsByRoaster } from '../data';

export function RoasterPage() {
  const { roasterId } = useParams<{ roasterId: string }>();
  const roaster = roasterId ? getRoasterById(roasterId) : undefined;
  const city = roaster ? getCityById(roaster.cityId) : undefined;
  const products = roasterId ? getProductsByRoaster(roasterId) : [];

  if (!roaster) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-coffee-900">Roaster not found</h1>
        <Link to="/" className="mt-4 inline-block text-coffee-600 hover:text-coffee-800">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Roaster hero */}
      <div className="relative h-64 overflow-hidden sm:h-80">
        <img src={roaster.imageUrl} alt={roaster.name} className="h-full w-full object-cover" onError={(e) => handleImageError(e, roaster.name, 'roaster')} />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-coffee-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="mx-auto max-w-7xl">
            {city && (
              <Link
                to={`/cities/${city.id}`}
                className="mb-3 inline-flex items-center gap-1 text-sm text-cream-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                {city.name}
              </Link>
            )}
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-white sm:text-4xl">{roaster.name}</h1>
              {roaster.featured && (
                <Badge variant="coffee" className="flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  Featured
                </Badge>
              )}
            </div>
            {city && (
              <div className="mt-2 flex flex-wrap items-center gap-3 text-cream-200">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {roaster.neighborhood}, {city.name}, {city.state}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Est. {roaster.founded}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* About */}
        <div className="mb-10 max-w-3xl">
          <p className="text-coffee-600 leading-relaxed text-lg">{roaster.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {roaster.specialties.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>
          <div className="mt-6">
            <a href={roaster.websiteUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline">
                <Globe className="h-4 w-4" />
                Visit {roaster.name} Website
              </Button>
            </a>
          </div>
        </div>

        {/* Products */}
        <div>
          <h2 className="mb-6 text-xl font-semibold text-coffee-900">
            Coffees from {roaster.name} ({products.length})
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
