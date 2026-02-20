import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Generate an SVG data URI placeholder with a coffee-themed color
 * and the first letter of the label centered.
 */
export function placeholderImage(label: string, type: 'city' | 'roaster' | 'product' = 'product'): string {
  const colors: Record<string, { bg: string; fg: string }> = {
    city: { bg: '#5a3f22', fg: '#f5ead6' },
    roaster: { bg: '#6f4f2a', fg: '#f5ead6' },
    product: { bg: '#8b6534', fg: '#fdf8f0' },
  };
  const { bg, fg } = colors[type];
  const letter = (label?.[0] ?? '?').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="${bg}"/>
    <text x="300" y="220" font-family="system-ui,sans-serif" font-size="120" font-weight="bold" fill="${fg}" text-anchor="middle">${letter}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** onError handler that swaps a broken <img> to a placeholder */
export function handleImageError(
  e: React.SyntheticEvent<HTMLImageElement>,
  label: string,
  type: 'city' | 'roaster' | 'product' = 'product'
) {
  const img = e.currentTarget;
  // Prevent infinite loop if placeholder itself fails
  if (!img.dataset.fallback) {
    img.dataset.fallback = '1';
    img.src = placeholderImage(label, type);
  }
}
