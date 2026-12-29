// Exact photo IDs originally inserted by the removed demo catalog and stock gallery.
const DEMO_UNSPLASH_IDS = [
  'photo-1518770660439-4636190af475',
  'photo-1526374965328-7f61d4dc18c5',
  'photo-1550751827-4bd374c3f58b',
  'photo-1555680202-c86f0e12f086',
  'photo-1563770660941-20978e870e26',
  'photo-1581092160607-ee22621dd758',
  'photo-1581092335397-9583fe92d232',
  'photo-1588702547919-26089e690ecc',
  'photo-1597733336794-12d05021d510',
  'photo-1612815154858-60aa4c59eaa6',
];

export function isDemoImageUrl(url: unknown): boolean {
  if (typeof url !== 'string') return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (!trimmed.includes('images.unsplash.com/')) return false;
  return DEMO_UNSPLASH_IDS.some((id) => trimmed.includes(id));
}

export function sanitizeProductImages(images?: string[]): string[] {
  if (!Array.isArray(images)) return [];
  return images.filter((url) => typeof url === 'string' && url.trim().length > 0 && !isDemoImageUrl(url));
}
