const DELETED_PRODUCTS_KEY = 'sam_epson_deleted_product_ids';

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
