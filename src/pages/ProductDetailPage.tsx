import { useParams, Link } from 'react-router-dom';
import { ExternalLink, ArrowLeft, MapPin } from 'lucide-react';
import { RoastLevelBadge } from '../components/RoastLevelBadge';
import { FlavorNotes } from '../components/FlavorNotes';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ProductCard';
import { getProductById, getRoasterById, getCityById, getProductsByRoaster } from '../data';
import { formatPrice, handleImageError } from '../lib/utils';

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = productId ? getProductById(productId) : undefined;
  const roaster = product ? getRoasterById(product.roasterId) : undefined;
  const city = roaster ? getCityById(roaster.cityId) : undefined;
  const relatedProducts = roaster
    ? getProductsByRoaster(roaster.id).filter((p) => p.id !== product?.id)
    : [];

  if (!product || !roaster) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-coffee-900">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-coffee-600 hover:text-coffee-800">
          Back to All Coffees
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to={`/roasters/${roaster.id}`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-coffee-500 hover:text-coffee-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {roaster.name}
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden rounded-2xl bg-coffee-100">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover aspect-square"
            onError={(e) => handleImageError(e, product.name, 'product')}
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <RoastLevelBadge level={product.roastLevel} className="self-start" />

          <h1 className="mt-3 text-3xl font-bold text-coffee-900 sm:text-4xl">
            {product.name}
          </h1>

          <Link
            to={`/roasters/${roaster.id}`}
            className="mt-2 flex items-center gap-1 text-coffee-500 hover:text-coffee-700 transition-colors"
          >
            {roaster.name}
            {city && (
              <span className="flex items-center gap-1 text-coffee-400 ml-2">
                <MapPin className="h-3.5 w-3.5" />
                {city.name}, {city.state}
              </span>
            )}
          </Link>

          <p className="mt-6 text-coffee-600 leading-relaxed">{product.description}</p>

          {/* Details grid */}
          <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-coffee-50 p-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-coffee-400">
                Origin
              </p>
              <p className="mt-1 text-sm font-medium text-coffee-800">{product.origin}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-coffee-400">
                Process
              </p>
              <p className="mt-1 text-sm font-medium text-coffee-800">{product.process}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-coffee-400">
                Roast Level
              </p>
              <p className="mt-1 text-sm font-medium text-coffee-800 capitalize">
                {product.roastLevel.replace('-', ' ')}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-coffee-400">
                Weight
              </p>
              <p className="mt-1 text-sm font-medium text-coffee-800">{product.weightOz} oz</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-medium uppercase tracking-wide text-coffee-400 mb-2">
              Flavor Notes
            </p>
            <FlavorNotes notes={product.flavorNotes} />
          </div>

          {/* Price + CTA */}
          <div className="mt-8 rounded-xl border border-coffee-200 bg-white p-6">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-coffee-900">
                {formatPrice(product.priceInCents)}
              </span>
              <span className="text-sm text-coffee-400">/ {product.weightOz}oz</span>
            </div>
            <p className="mt-1 text-xs text-coffee-400">Price on roaster's site</p>
            <a
              href={product.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block"
            >
              <Button size="lg" className="w-full">
                Buy from {roaster.name}
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 border-t border-coffee-100 pt-12">
          <h2 className="mb-6 text-xl font-semibold text-coffee-900">
            More from {roaster.name}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
