import type { Product, ProductCategory } from '../types/store';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';
export type PriceRange = 'all' | 'under-250' | '250-500' | 'over-500';
export type CollectionFilter = 'all' | 'novidades' | 'colecoes';

export interface CatalogQuery {
  category: 'all' | ProductCategory;
  collection: CollectionFilter;
  priceRange: PriceRange;
  size: string;
  search: string;
  sortBy: SortOption;
}

export function filterAndSortProducts(
  products: Product[],
  query: CatalogQuery
): Product[] {
  const cleanSearch = query.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (query.category !== 'all' && product.category !== query.category) {
      return false;
    }

    if (
      query.collection !== 'all' &&
      !product.collections.includes(query.collection)
    ) {
      return false;
    }

    if (query.size !== 'all' && !product.sizes.includes(query.size)) {
      return false;
    }

    if (query.priceRange === 'under-250' && product.price > 250) {
      return false;
    }
    if (
      query.priceRange === '250-500' &&
      (product.price <= 250 || product.price > 500)
    ) {
      return false;
    }
    if (query.priceRange === 'over-500' && product.price <= 500) {
      return false;
    }

    if (cleanSearch) {
      const matchesText =
        product.name.toLowerCase().includes(cleanSearch) ||
        product.categoryLabel.toLowerCase().includes(cleanSearch) ||
        product.description.toLowerCase().includes(cleanSearch) ||
        product.composition.toLowerCase().includes(cleanSearch);
      if (!matchesText) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (query.sortBy === 'price-asc') return a.price - b.price;
    if (query.sortBy === 'price-desc') return b.price - a.price;
    if (query.sortBy === 'newest') return b.releaseOrder - a.releaseOrder;
    return Number(b.featured) - Number(a.featured) || b.releaseOrder - a.releaseOrder;
  });
}

export function findProductBySlug(
  products: Product[],
  slug: string
): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function findRelatedProducts(
  products: Product[],
  product: Product,
  limit = 4
): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
