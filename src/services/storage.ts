import { STORE_CONFIG } from '../config/store';
import type { CartItem, Product } from '../types/store';

interface PersistedCartEntry {
  productId: string;
  size: string;
  quantity: number;
}

const prefix = STORE_CONFIG.brand.storageKeyPrefix;

export const STORAGE_KEYS = {
  cart: `${prefix}_cart_v1`,
  favorites: `${prefix}_favorites_v1`,
  newsletter: `${prefix}_newsletter_v1`,
} as const;

function canUseLocalStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function loadPersistedCart(catalog: Product[]): CartItem[] {
  if (!canUseLocalStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.cart);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const byId = new Map(catalog.map((p) => [p.id, p]));
    const restored: CartItem[] = [];

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const candidate = entry as Partial<PersistedCartEntry>;
      if (typeof candidate.productId !== 'string') continue;

      const product = byId.get(candidate.productId);
      if (!product) continue;

      const safeSize =
        typeof candidate.size === 'string' &&
        product.sizes.includes(candidate.size)
          ? candidate.size
          : product.sizes[0] || 'Único';

      const rawQty =
        typeof candidate.quantity === 'number' && Number.isFinite(candidate.quantity)
          ? Math.floor(candidate.quantity)
          : 1;
      const safeQuantity = Math.min(99, Math.max(1, rawQty));

      const existing = restored.find(
        (item) => item.productId === product.id && item.size === safeSize
      );
      if (existing) {
        existing.quantity = Math.min(99, existing.quantity + safeQuantity);
        continue;
      }

      restored.push({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        categoryLabel: product.categoryLabel,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        image: product.images[0],
        size: safeSize,
        availableSizes: product.sizes,
        quantity: safeQuantity,
      });
    }

    return restored;
  } catch {
    return [];
  }
}

export function savePersistedCart(cart: CartItem[]): void {
  if (!canUseLocalStorage()) return;
  try {
    const minimal: PersistedCartEntry[] = cart.map((item) => ({
      productId: item.productId,
      size: item.size,
      quantity: item.quantity,
    }));
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(minimal));
  } catch {
    // Ignore storage quota or private mode errors safely
  }
}

export function loadPersistedFavorites(catalog: Product[]): string[] {
  if (!canUseLocalStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.favorites);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const validIds = new Set(catalog.map((p) => p.id));
    const unique = new Set<string>();
    for (const item of parsed) {
      if (typeof item === 'string' && validIds.has(item)) {
        unique.add(item);
      }
    }
    return Array.from(unique);
  } catch {
    return [];
  }
}

export function savePersistedFavorites(favorites: string[]): void {
  if (!canUseLocalStorage()) return;
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.favorites,
      JSON.stringify(favorites)
    );
  } catch {
    // Ignore storage quota or private mode errors safely
  }
}

export function saveNewsletterSubscription(email: string): void {
  if (!canUseLocalStorage()) return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.newsletter);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
    if (!list.includes(email)) {
      window.localStorage.setItem(
        STORAGE_KEYS.newsletter,
        JSON.stringify([...list, email])
      );
    }
  } catch {
    // Ignore storage errors safely
  }
}
