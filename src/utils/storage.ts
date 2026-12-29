import { Product } from '../types';
import { sanitizeProductImages } from './images';

const DELETED_PRODUCTS_KEY = 'sam_epson_deleted_product_ids';
const CACHED_PRODUCTS_KEY = 'sam_epson_cached_products_v1';

export function getDeletedProductIds(): Set<string> {
  try {
    const raw = localStorage.getItem(DELETED_PRODUCTS_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        return new Set(arr);
      }
    }
  } catch (e) {
    console.warn('Failed to read deleted product IDs:', e);
  }
  return new Set<string>();
}

export function addDeletedProductId(id: string): void {
  try {
    const set = getDeletedProductIds();
    set.add(id);
    localStorage.setItem(DELETED_PRODUCTS_KEY, JSON.stringify(Array.from(set)));
  } catch (e) {
    console.warn('Failed to save deleted product ID:', e);
  }
}

export function removeDeletedProductId(id: string): void {
  try {
    const set = getDeletedProductIds();
    set.delete(id);
    localStorage.setItem(DELETED_PRODUCTS_KEY, JSON.stringify(Array.from(set)));
  } catch (e) {
    console.warn('Failed to remove deleted product ID:', e);
  }
}

export function getCachedProducts(): Product[] {
  try {
    const raw = localStorage.getItem(CACHED_PRODUCTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const deletedIds = getDeletedProductIds();
    return parsed
      .filter((p): p is Product => Boolean(p && typeof p.id === 'string' && !deletedIds.has(p.id)))
      .map((p) => ({
        ...p,
        images: sanitizeProductImages(p.images),
      }));
  } catch (e) {
    console.warn('Failed to read cached products:', e);
    return [];
  }
}

export function setCachedProducts(products: Product[]): void {
  try {
    const sanitized = products.map((p) => ({
      ...p,
      images: sanitizeProductImages(p.images),
    }));
    localStorage.setItem(CACHED_PRODUCTS_KEY, JSON.stringify(sanitized));
  } catch (e) {
    // If localStorage quota is exceeded (e.g., many large base64 photos), drop stale cache cleanly
    try {
      localStorage.removeItem(CACHED_PRODUCTS_KEY);
    } catch {
      // ignore
    }
    console.warn('Could not cache products locally (storage limit reached):', e);
  }
}

