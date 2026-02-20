import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchBar } from './SearchBar';

export function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-coffee-900 via-coffee-800 to-coffee-700">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover Local
            <span className="block text-coffee-300">Coffee Roasters</span>
          </h1>
          <p className="mt-4 text-lg text-cream-300 sm:text-xl">
            Curated specialty coffee from independent roasters across America's top cities. Find your next favorite bag.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 mx-auto max-w-lg">
            <SearchBar value={query} onChange={setQuery} size="lg" />
          </form>
          <p className="mt-3 text-sm text-coffee-400">
            Try "Ethiopia", "light roast", or "chocolate"
          </p>
        </div>
      </div>
    </section>
  );
}
