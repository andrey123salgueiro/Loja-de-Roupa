import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../../config/store';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../ProductCard';

export function FeaturedProductsSection() {
  const { featuredSection } = STORE_CONFIG;
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
      <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
            {featuredSection.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-3xl">
            {featuredSection.title}
          </h2>
        </div>

        <Link
          to={featuredSection.ctaTo}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-brand-ink transition-colors hover:text-brand-muted whitespace-nowrap shrink-0"
        >
          <span>{featuredSection.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
