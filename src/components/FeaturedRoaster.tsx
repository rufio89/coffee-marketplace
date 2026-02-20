import { Link } from 'react-router-dom';
import { Star, ArrowRight, MapPin } from 'lucide-react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { handleImageError } from '../lib/utils';
import { getFeaturedRoasters, getCityById, getProductsByRoaster } from '../data';

export function FeaturedRoaster() {
  const featured = getFeaturedRoasters();
  if (featured.length === 0) return null;
  const roaster = featured[0];
  const city = getCityById(roaster.cityId);
  const productCount = getProductsByRoaster(roaster.id).length;

  return (
    <section className="bg-gradient-to-r from-coffee-50 to-cream-100 border-y border-coffee-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row">
          <div className="w-full md:w-2/5">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={roaster.imageUrl}
                alt={roaster.name}
                className="h-64 w-full object-cover md:h-80"
                onError={(e) => handleImageError(e, roaster.name, 'roaster')}
              />
            </div>
          </div>
          <div className="w-full md:w-3/5">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="coffee" className="flex items-center gap-1">
                <Star className="h-3 w-3" />
                Featured Roaster
              </Badge>
            </div>
            <h2 className="text-3xl font-bold text-coffee-900">{roaster.name}</h2>
            {city && (
              <div className="mt-2 flex items-center gap-1 text-coffee-500">
                <MapPin className="h-4 w-4" />
                <span>
                  {roaster.neighborhood}, {city.name}, {city.state}
                </span>
                <span className="mx-2 text-coffee-300">&middot;</span>
                <span>Est. {roaster.founded}</span>
              </div>
            )}
            <p className="mt-4 text-coffee-600 leading-relaxed">{roaster.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {roaster.specialties.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`/roasters/${roaster.id}`}>
                <Button size="lg">
                  Explore {productCount} Coffees
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href={roaster.websiteUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg">
                  Visit Website
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
