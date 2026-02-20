import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { FeaturedRoaster } from '../components/FeaturedRoaster';
import { CityCard } from '../components/CityCard';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/Button';
import { cities, getTrendingProducts } from '../data';

export function HomePage() {
  const trending = getTrendingProducts();

  return (
    <>
      <Hero />
      <FeaturedRoaster />

      {/* Browse by City */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-coffee-900 sm:text-3xl">
              Browse by City
            </h2>
            <p className="mt-1 text-coffee-500">
              Explore indie roasters across {cities.length} cities
            </p>
          </div>
          <Link to="/cities">
            <Button variant="ghost" className="hidden sm:inline-flex">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {cities.slice(0, 8).map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link to="/cities">
            <Button variant="outline">
              View All Cities
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Trending Coffees */}
      <section className="bg-coffee-50/50 border-t border-coffee-100">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-coffee-900 sm:text-3xl">
                Trending Coffees
              </h2>
              <p className="mt-1 text-coffee-500">
                Popular picks from top roasters
              </p>
            </div>
            <Link to="/products">
              <Button variant="ghost" className="hidden sm:inline-flex">
                Browse All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trending.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/products">
              <Button variant="outline">
                View All Coffees
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
