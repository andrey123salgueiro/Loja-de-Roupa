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
    <article className="group flex flex-col">
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-surface">
        <Link
          to={`/produto/${product.slug}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
        >
          <SafeImage
            src={primaryImage.src}
            alt={primaryImage.alt}
            objectPosition={primaryImage.objectPosition}
            scaleClass={primaryImage.scaleClass}
            className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 bg-white/90 px-2 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-brand-ink">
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
          className="absolute top-2 right-2 inline-flex h-10 w-10 items-center justify-center bg-white/85 text-brand-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.6}
            fill={favorited ? 'currentColor' : 'none'}
          />
        </button>

        {showSizePicker && (
          <div className="absolute inset-x-3 bottom-3 border border-black/10 bg-white/95 p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-brand-muted">
                Escolha o tamanho
              </span>
              <button
                type="button"
                onClick={() => setShowSizePicker(false)}
                className="text-[11px] text-brand-muted hover:text-brand-ink"
              >
                Fechar
              </button>
            </div>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSelectSize(size)}
                  className="border border-black/15 py-1.5 text-xs font-medium text-brand-ink transition-colors hover:border-brand-ink hover:bg-brand-ink hover:text-white"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Card Metadata */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2">
        <div>
          <p className="text-[11px] tracking-[0.12em] uppercase text-brand-muted">
            {product.categoryLabel}
          </p>
          <Link
            to={`/produto/${product.slug}`}
            className="mt-1 block font-display text-[15px] font-medium text-brand-ink transition-colors hover:text-brand-muted"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-baseline gap-2">
            <span className="tabular-nums text-sm font-medium text-brand-ink">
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
            className="inline-flex h-9 items-center gap-1.5 border border-black/15 px-3 text-[11px] font-medium tracking-[0.1em] uppercase text-brand-ink whitespace-nowrap shrink-0 transition-colors hover:border-brand-ink hover:bg-brand-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
