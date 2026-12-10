import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  filterAndSortProducts,
  findProductBySlug,
  findRelatedProducts,
} from '../catalog.ts';
import type { Product } from '../../types/store.ts';

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    slug: 'camiseta-base',
    name: 'Camiseta Base',
    category: 'masculino',
    categoryLabel: 'Masculino',
    collections: ['novidades'],
    price: 180,
    sizes: ['P', 'M', 'G'],
    hasSizeVariations: true,
    images: [{ src: '/a.jpg', alt: 'Camiseta' }],
    description: 'Algodão pesado',
    details: [],
    composition: '100% Algodão',
    featured: true,
    releaseOrder: 2,
  },
  {
    id: 'p2',
    slug: 'calca-alfaiataria',
    name: 'Calça Alfaiataria',
    category: 'feminino',
    categoryLabel: 'Feminino',
    collections: ['colecoes'],
    price: 250,
    sizes: ['PP', 'P'],
    hasSizeVariations: true,
    images: [{ src: '/b.jpg', alt: 'Calça' }],
    description: 'Linho e viscose',
    details: [],
    composition: 'Linho',
    featured: false,
    releaseOrder: 3,
  },
  {
    id: 'p3',
    slug: 'casaco-estruturado',
    name: 'Casaco Estruturado',
    category: 'feminino',
    categoryLabel: 'Feminino',
    collections: ['colecoes'],
    price: 620,
    sizes: ['M', 'G'],
    hasSizeVariations: true,
    images: [{ src: '/c.jpg', alt: 'Casaco' }],
    description: 'Lã fria',
    details: [],
    composition: 'Lã',
    featured: true,
    releaseOrder: 1,
  },
];

describe('catalog service', () => {
  it('filters by category and size accurately', () => {
    const res = filterAndSortProducts(MOCK_PRODUCTS, {
      category: 'feminino',
      collection: 'all',
      priceRange: 'all',
      size: 'PP',
      search: '',
      sortBy: 'featured',
    });
    assert.equal(res.length, 1);
    assert.equal(res[0].id, 'p2');
  });

  it('keeps price ranges mutually exclusive at boundary 250', () => {
    const underOrEqual250 = filterAndSortProducts(MOCK_PRODUCTS, {
      category: 'all',
      collection: 'all',
      priceRange: 'under-250',
      size: 'all',
      search: '',
      sortBy: 'featured',
    });
    const between250And500 = filterAndSortProducts(MOCK_PRODUCTS, {
      category: 'all',
      collection: 'all',
      priceRange: '250-500',
      size: 'all',
      search: '',
      sortBy: 'featured',
    });
    assert.deepEqual(
      underOrEqual250.map((p) => p.id),
      ['p1', 'p2']
    );
    assert.deepEqual(between250And500, []);
  });

  it('sorts by ascending price and newest releaseOrder', () => {
    const asc = filterAndSortProducts(MOCK_PRODUCTS, {
      category: 'all',
      collection: 'all',
      priceRange: 'all',
      size: 'all',
      search: '',
      sortBy: 'price-asc',
    });
    assert.deepEqual(
      asc.map((p) => p.price),
      [180, 250, 620]
    );

    const newest = filterAndSortProducts(MOCK_PRODUCTS, {
      category: 'all',
      collection: 'all',
      priceRange: 'all',
      size: 'all',
      search: '',
      sortBy: 'newest',
    });
    assert.deepEqual(
      newest.map((p) => p.id),
      ['p2', 'p1', 'p3']
    );
  });

  it('finds product by slug and prioritizes same-category related items', () => {
    const target = findProductBySlug(MOCK_PRODUCTS, 'calca-alfaiataria');
    assert.ok(target);
    const related = findRelatedProducts(MOCK_PRODUCTS, target, 2);
    assert.equal(related[0].id, 'p3');
    assert.equal(related.length, 2);
  });
});
