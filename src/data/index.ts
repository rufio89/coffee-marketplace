import { cities } from './cities';
import { roasters } from './roasters';
import { products } from './products';
import type { City, Roaster, Product, RoastLevel } from '../types';

export { cities, roasters, products };

export function getCityById(id: string): City | undefined {
  return cities.find((c) => c.id === id);
}

export function getRoasterById(id: string): Roaster | undefined {
  return roasters.find((r) => r.id === id);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRoastersByCity(cityId: string): Roaster[] {
  return roasters.filter((r) => r.cityId === cityId);
}

export function getProductsByRoaster(roasterId: string): Product[] {
  return products.filter((p) => p.roasterId === roasterId);
}

export function getFeaturedRoasters(): Roaster[] {
  return roasters.filter((r) => r.featured);
}

export function getRoasterCount(cityId: string): number {
  return roasters.filter((r) => r.cityId === cityId).length;
}

export function getUniqueOrigins(): string[] {
  const origins = new Set(products.map((p) => p.origin));
  return Array.from(origins).sort();
}

export function getUniqueRoastLevels(): RoastLevel[] {
  const levels = new Set(products.map((p) => p.roastLevel));
  return Array.from(levels);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.origin.toLowerCase().includes(q) ||
      p.flavorNotes.some((n) => n.toLowerCase().includes(q)) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getTrendingProducts(): Product[] {
  // Return a curated selection of products from different roasters
  const trendingIds = [
    'blanchards-ethiopia-banko',
    'sey-ethiopia-worka',
    'district-gesha-village',
    'panther-old-school-espresso',
    'elixr-ethiopia-yirgacheffe',
    'cognoscenti-kenya-kirinyaga',
    'big-shoulders-smart-ass',
    'tweed-colombia-pink-bourbon',
    'sweet-bloom-ethiopia-raro',
    'bird-rock-ethiopia-ardi',
    'heart-ethiopia-banko-gotiti',
    'george-howell-ethiopia-mamuto',
  ];
  return trendingIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);
}
