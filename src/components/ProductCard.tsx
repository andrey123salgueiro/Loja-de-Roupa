import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/store';
import { formatBRL } from '../utils/format';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [showSizePicker, setShowSizePicker] = useState(false);

  const favorited = isFavorite(product.id);
  const primaryImage = product.images[0];

  const handleQuickAddClick = () => {
    if (!product.hasSizeVariations) {
      addToCart(product, product.sizes[0] || 'Único', 1, true);
      return;
    }
    setShowSizePicker((prev) => !prev);
  };

  const handleSelectSize = (size: string) => {
    addToCart(product, size, 1, true);
    setShowSizePicker(false);
  };

  return (
    <article className="group flex min-w-0 flex-col">
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-surface">
        <Link
          to={`/produto/${product.slug}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
        >
          <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
            <SafeImage
              src={primaryImage.src}
              alt={primaryImage.alt}
              objectPosition={primaryImage.objectPosition}
              transformOrigin={primaryImage.transformOrigin}
              scaleClass={primaryImage.scaleClass}
            />
          </div>
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute top-2 left-2 bg-white/90 px-1.5 py-0.5 text-[9px] font-medium tracking-[0.1em] uppercase text-brand-ink sm:top-3 sm:left-3 sm:px-2 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
            {product.badge === 'PROMO' ? 'Promoção' : 'Novo'}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={
            favorited
              ? `Remover ${product.name} dos favoritos`
              : `Adicionar ${product.name} aos favoritos`
          }
          aria-pressed={favorited}
          className="absolute top-1.5 right-1.5 inline-flex h-9 w-9 items-center justify-center bg-white/85 text-brand-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink sm:top-2 sm:right-2 sm:h-10 sm:w-10"
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.6}
            fill={favorited ? 'currentColor' : 'none'}
          />
        </button>

        {showSizePicker && (
          <div className="absolute inset-x-2 bottom-2 border border-black/10 bg-white/95 p-2.5 backdrop-blur-sm sm:inset-x-3 sm:bottom-3 sm:p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium tracking-[0.08em] uppercase text-brand-muted sm:text-[11px] sm:tracking-[0.1em]">
                Tamanho
              </span>
              <button
                type="button"
                onClick={() => setShowSizePicker(false)}
                className="text-[11px] text-brand-muted hover:text-brand-ink"
              >
                Fechar
              </button>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSelectSize(size)}
                  className="min-h-8 border border-black/15 py-1.5 text-xs font-medium text-brand-ink transition-colors hover:border-brand-ink hover:bg-brand-ink hover:text-white"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Card Metadata */}
      <div className="mt-3 flex min-w-0 flex-1 flex-col justify-between gap-2.5 sm:mt-3.5">
        <div className="min-w-0">
          <p className="text-[11px] tracking-[0.12em] uppercase text-brand-muted">
            {product.categoryLabel}
          </p>
          <Link
            to={`/produto/${product.slug}`}
            className="mt-1 block font-display text-[15px] leading-snug font-medium text-brand-ink transition-colors hover:text-brand-muted"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex flex-col gap-2.5 pt-0.5 xl:flex-row xl:items-center xl:justify-between xl:gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="tabular-nums text-sm font-semibold text-brand-ink sm:text-[15px]">
              {formatBRL(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="tabular-nums text-xs text-brand-muted line-through">
                {formatBRL(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAddClick}
            aria-label={`Adicionar ${product.name} à sacola`}
            className="inline-flex h-10 w-full items-center justify-center gap-1.5 border border-black/15 px-3 text-[11px] font-medium tracking-[0.1em] uppercase text-brand-ink whitespace-nowrap transition-colors hover:border-brand-ink hover:bg-brand-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink xl:h-9 xl:w-auto xl:shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
