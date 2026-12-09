import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STORE_CONFIG } from '../../config/store';
import { SafeImage } from '../SafeImage';

export function CategoriesSection() {
  const { categorySection } = STORE_CONFIG;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
            {categorySection.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-3xl">
            {categorySection.title}
          </h2>
        </div>

        <Link
          to="/produtos"
          className="text-xs font-medium tracking-[0.14em] uppercase text-brand-ink underline underline-offset-4 transition-colors hover:text-brand-muted whitespace-nowrap shrink-0"
        >
          Ver todas as categorias
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        {categorySection.items.map((cat) => (
          <Link
            key={cat.id}
            to={cat.to}
            className="group relative block overflow-hidden bg-brand-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink"
          >
            <div className="aspect-[3/4] w-full overflow-hidden">
              <SafeImage
                src={cat.image.src}
                alt={cat.image.alt}
                className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[0.12em]">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs text-white/80">{cat.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1 border-b border-white/60 pb-0.5 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors group-hover:border-white whitespace-nowrap shrink-0">
                {cat.ctaLabel}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
