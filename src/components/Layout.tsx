import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navigation } from './Navigation';
import { Coffee, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-coffee-200 bg-coffee-900 text-cream-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Coffee className="h-6 w-6 text-coffee-400" />
              <span className="text-lg font-bold text-white">
                Local<span className="text-coffee-400">Roast</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-cream-300">
              Discover exceptional coffee from independent roasters across America's top cities.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/cities" className="text-cream-300 transition-colors hover:text-white">
                  Browse Cities
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-cream-300 transition-colors hover:text-white">
                  All Coffees
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">About</h4>
            <p className="mt-3 text-sm text-cream-300">
              Local Roast is a curated coffee discovery platform. We earn a small
              commission when you purchase through our links, at no extra cost to you.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-coffee-800 pt-6 text-center text-sm text-cream-400">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 text-red-400" /> for indie coffee roasters
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
