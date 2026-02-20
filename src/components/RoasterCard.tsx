import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { handleImageError } from '../lib/utils';
import { getCityById } from '../data';
import type { Roaster } from '../types';

interface RoasterCardProps {
  roaster: Roaster;
}

export function RoasterCard({ roaster }: RoasterCardProps) {
  const city = getCityById(roaster.cityId);

  return (
    <Link to={`/roasters/${roaster.id}`}>
      <Card hover className="group overflow-hidden">
        <div className="relative h-44 overflow-hidden">
          <img
            src={roaster.imageUrl}
            alt={roaster.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => handleImageError(e, roaster.name, 'roaster')}
          />
          {roaster.featured && (
            <div className="absolute top-3 left-3">
              <Badge variant="coffee" className="flex items-center gap-1">
                <Star className="h-3 w-3" />
                Featured
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="space-y-2">
          <h3 className="font-semibold text-coffee-900 group-hover:text-coffee-700 transition-colors">
            {roaster.name}
          </h3>
          {city && (
            <div className="flex items-center gap-1 text-sm text-coffee-500">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {roaster.neighborhood}, {city.name}
              </span>
            </div>
          )}
          <p className="text-sm text-coffee-400">Est. {roaster.founded}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {roaster.specialties.slice(0, 3).map((s) => (
              <Badge key={s} variant="default">
                {s}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
