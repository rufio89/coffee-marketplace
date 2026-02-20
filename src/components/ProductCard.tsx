import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import { RoastLevelBadge } from './RoastLevelBadge';
import { FlavorNotes } from './FlavorNotes';
import { formatPrice, handleImageError } from '../lib/utils';
import { getRoasterById } from '../data';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const roaster = getRoasterById(product.roasterId);

  return (
    <Card hover className="flex flex-col">
      <Link to={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden rounded-t-xl bg-coffee-100">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => handleImageError(e, product.name, 'product')}
          />
          <div className="absolute top-3 left-3">
            <RoastLevelBadge level={product.roastLevel} />
          </div>
        </div>
      </Link>
      <CardContent className="flex flex-1 flex-col gap-2">
        <Link
          to={`/products/${product.id}`}
          className="font-semibold text-coffee-900 hover:text-coffee-700 transition-colors"
        >
          {product.name}
        </Link>
        {roaster && (
          <Link
            to={`/roasters/${roaster.id}`}
            className="text-sm text-coffee-500 hover:text-coffee-700 transition-colors"
          >
            {roaster.name}
          </Link>
        )}
        <p className="text-xs text-coffee-400">{product.origin} &middot; {product.process}</p>
        <FlavorNotes notes={product.flavorNotes} />
        <div className="mt-auto flex items-center justify-between pt-3">
          <div>
            <span className="text-lg font-bold text-coffee-900">
              {formatPrice(product.priceInCents)}
            </span>
            <span className="text-xs text-coffee-400 ml-1">/ {product.weightOz}oz</span>
          </div>
          <a
            href={product.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-coffee-700 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-coffee-800"
            onClick={(e) => e.stopPropagation()}
          >
            Shop Now
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
