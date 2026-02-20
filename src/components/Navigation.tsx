import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Coffee, Menu, X, Search } from 'lucide-react';
import { cities } from '../data';

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
      setMobileOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-coffee-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
            <Coffee className="h-7 w-7 text-coffee-700" />
            <span className="text-xl font-bold text-coffee-900">
              Local<span className="text-coffee-600">Roast</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 md:flex">
            <div className="group relative">
              <button className="text-sm font-medium text-coffee-600 transition-colors hover:text-coffee-900">
                Cities
              </button>
              <div className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all group-hover:pointer-events-auto group-hover:opacity-100">
                <div className="w-56 rounded-xl border border-coffee-200 bg-white p-2 shadow-lg">
                  {cities.map((city) => (
                    <Link
                      key={city.id}
                      to={`/cities/${city.id}`}
                      className="block rounded-lg px-3 py-2 text-sm text-coffee-700 transition-colors hover:bg-coffee-50"
                    >
                      {city.name}, {city.state}
                    </Link>
                  ))}
                  <div className="border-t border-coffee-100 mt-1 pt-1">
                    <Link
                      to="/cities"
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-coffee-700 transition-colors hover:bg-coffee-50"
                    >
                      View All Cities
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-coffee-600 transition-colors hover:text-coffee-900"
            >
              All Coffees
            </Link>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-lg p-2 text-coffee-500 transition-colors hover:bg-coffee-50 hover:text-coffee-700"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-coffee-600 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop search bar */}
        {searchOpen && (
          <div className="hidden border-t border-coffee-100 py-3 md:block">
            <form onSubmit={handleSearch} className="mx-auto max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-coffee-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search coffees, roasters, origins..."
                  className="w-full rounded-lg border border-coffee-200 bg-white py-2 pl-9 pr-4 text-sm text-coffee-900 placeholder-coffee-400 focus:border-coffee-500 focus:outline-none focus:ring-2 focus:ring-coffee-500/20"
                  autoFocus
                />
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-coffee-100 bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            <form onSubmit={handleSearch} className="pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-coffee-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search coffees..."
                  className="w-full rounded-lg border border-coffee-200 bg-white py-2 pl-9 pr-4 text-sm text-coffee-900 placeholder-coffee-400 focus:border-coffee-500 focus:outline-none"
                />
              </div>
            </form>
            <Link
              to="/cities"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-coffee-700 transition-colors hover:bg-coffee-50"
            >
              Browse Cities
            </Link>
            <Link
              to="/products"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-coffee-700 transition-colors hover:bg-coffee-50"
            >
              All Coffees
            </Link>
            <div className="border-t border-coffee-100 pt-2 mt-2">
              <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-coffee-400">
                Cities
              </p>
              {cities.map((city) => (
                <Link
                  key={city.id}
                  to={`/cities/${city.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-1.5 text-sm text-coffee-600 transition-colors hover:bg-coffee-50"
                >
                  {city.name}, {city.state}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
