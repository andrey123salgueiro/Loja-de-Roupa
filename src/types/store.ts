export type ProductCategory = 'feminino' | 'masculino' | 'acessorios';

export type ProductBadge = 'NOVO' | 'PROMO';

export interface ProductImage {
  src: string;
  alt: string;
  objectPosition?: string;
  transformOrigin?: string;
  scaleClass?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  collections: ('novidades' | 'colecoes')[];
  price: number;
  compareAtPrice?: number;
  badge?: ProductBadge;
  sizes: string[];
  hasSizeVariations: boolean;
  images: ProductImage[];
  description: string;
  details: string[];
  composition: string;
  featured: boolean;
  releaseOrder: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  image: ProductImage;
  size: string;
  availableSizes: string[];
  quantity: number;
}

export interface NavItem {
  label: string;
  to: string;
  filterCategory?: string;
}

export interface CategoryHighlight {
  id: ProductCategory;
  title: string;
  subtitle: string;
  ctaLabel: string;
  to: string;
  image: ProductImage;
}

export interface PolicyDocument {
  slug: string;
  title: string;
  updatedAt: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
}
