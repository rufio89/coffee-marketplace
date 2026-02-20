import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { Card } from './ui/Card';
import { handleImageError } from '../lib/utils';
import { getRoasterCount } from '../data';
import type { City } from '../types';

interface CityCardProps {
  city: City;
}

export function CityCard({ city }: CityCardProps) {
  const roasterCount = getRoasterCount(city.id);

  return (
    <Link to={`/cities/${city.id}`}>
      <Card hover className="group overflow-hidden">
        <div className="relative h-40 overflow-hidden">
          <img
            src={city.imageUrl}
            alt={city.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => handleImageError(e, city.name, 'city')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/70 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="text-lg font-bold text-white">{city.name}</h3>
            <div className="flex items-center gap-1 text-sm text-cream-200">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {roasterCount} roaster{roasterCount !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
