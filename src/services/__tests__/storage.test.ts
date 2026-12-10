import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import {
  STORAGE_KEYS,
  loadPersistedCart,
  loadPersistedFavorites,
  savePersistedCart,
} from '../storage.ts';
import type { Product } from '../../types/store.ts';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
    clear: () => map.clear(),
  };
}

const CATALOG: Product[] = [
  {
    id: 'prod-1',
    slug: 'camisa-teste',
    name: 'Camisa Teste',
    category: 'masculino',
    categoryLabel: 'Masculino',
    collections: ['novidades'],
    price: 389.9,
    sizes: ['P', 'M', 'G'],
    hasSizeVariations: true,
    images: [{ src: '/img.jpg', alt: 'Camisa' }],
    description: 'Desc',
    details: [],
    composition: 'Algodão',
    featured: true,
    releaseOrder: 1,
  },
];

describe('storage service', () => {
  beforeEach(() => {
    const storage = createMemoryStorage();
    Object.defineProperty(globalThis, 'window', {
      value: { localStorage: storage },
      configurable: true,
    });
  });

  it('discards unknown products, clamps quantities, and restores official catalog price', () => {
    window.localStorage.setItem(
      STORAGE_KEYS.cart,
      JSON.stringify([
        { productId: 'prod-inexistente', size: 'M', quantity: 2, price: 1 },
        { productId: 'prod-1', size: 'XXG', quantity: 500, price: 0.01 },
        { productId: 'prod-1', size: 'M', quantity: -4, price: 1 },
      ])
    );

    const restored = loadPersistedCart(CATALOG);
    assert.equal(restored.length, 2);

    assert.equal(restored[0].size, 'P');
    assert.equal(restored[0].quantity, 99);
    assert.equal(restored[0].price, 389.9);

    assert.equal(restored[1].size, 'M');
    assert.equal(restored[1].quantity, 1);
    assert.equal(restored[1].price, 389.9);
  });

  it('recovers safely from corrupted JSON in localStorage', () => {
    window.localStorage.setItem(STORAGE_KEYS.cart, '{invalid-json');
    window.localStorage.setItem(STORAGE_KEYS.favorites, 'not-an-array');

    assert.deepEqual(loadPersistedCart(CATALOG), []);
    assert.deepEqual(loadPersistedFavorites(CATALOG), []);
  });

  it('persists minimal cart payload without trusting client prices on reload', () => {
    savePersistedCart([
      {
        productId: 'prod-1',
        slug: 'camisa-teste',
        name: 'Camisa Teste',
        categoryLabel: 'Masculino',
        price: 9999,
        image: { src: '/img.jpg', alt: 'Camisa' },
        size: 'G',
        availableSizes: ['P', 'M', 'G'],
        quantity: 2,
      },
    ]);

    const raw = window.localStorage.getItem(STORAGE_KEYS.cart);
    assert.ok(raw);
    assert.equal(raw.includes('9999'), false);

    const reloaded = loadPersistedCart(CATALOG);
    assert.equal(reloaded[0].price, 389.9);
    assert.equal(reloaded[0].quantity, 2);
  });

  it('deduplicates and validates favorite IDs against catalog', () => {
    window.localStorage.setItem(
      STORAGE_KEYS.favorites,
      JSON.stringify(['prod-1', 'prod-1', 'invalido', 123])
    );

    assert.deepEqual(loadPersistedFavorites(CATALOG), ['prod-1']);
  });
});
