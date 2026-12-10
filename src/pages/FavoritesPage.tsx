import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatBRL } from '../utils/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

export function FavoritesPage() {
  useDocumentTitle('Favoritos', 'Peças salvas na sua lista de desejos.');

  const { favorites, toggleFavorite, addToCart } = useStore();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [sizeErrors, setSizeErrors] = useState<Record<string, boolean>>({});

  const favoriteProducts = PRODUCTS.filter((product) =>
    favorites.includes(product.id)
  );

  const handleMoveToCart = (productId: string) => {
    const product = favoriteProducts.find((p) => p.id === productId);
    if (!product) return;

    const chosenSize = product.hasSizeVariations
      ? selectedSizes[product.id]
      : product.sizes[0] || 'Único';

    if (!chosenSize) {
      setSizeErrors((prev) => ({ ...prev, [product.id]: true }));
      return;
    }

    addToCart(product, chosenSize, 1, true);
    setSizeErrors((prev) => ({ ...prev, [product.id]: false }));
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="border-b border-black/10 pb-8">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
          LISTA PESSOAL
        </p>
        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.02em] text-brand-ink sm:text-4xl">
            FAVORITOS
          </h1>
          <p className="tabular-nums text-xs tracking-[0.08em] uppercase text-brand-muted">
            {favoriteProducts.length}{' '}
            {favoriteProducts.length === 1 ? 'peça salva' : 'peças salvas'}
          </p>
        </div>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center border border-black/10 bg-brand-surface px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center bg-brand-bg text-brand-muted">
            <Heart className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <h2 className="mt-5 font-display text-xl font-medium text-brand-ink">
            Sua lista de favoritos está vazia
          </h2>
          <p className="mt-2 max-w-md text-sm text-brand-muted">
            Salve suas peças preferidas durante a navegação para comparar
            combinações e adicionar à sacola quando desejar.
          </p>
          <Link
            to="/produtos"
            className="mt-7 inline-flex items-center justify-center bg-brand-ink px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-black"
          >
            Explorar coleção
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {favoriteProducts.map((product) => {
            const currentSize = selectedSizes[product.id];
            const hasError = Boolean(sizeErrors[product.id]);

            return (
              <article
                key={product.id}
                className="flex flex-col border border-black/10 bg-brand-bg"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-surface">
                  <Link to={`/produto/${product.slug}`} className="group block h-full w-full">
                    <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                      <SafeImage
                        src={product.images[0].src}
                        alt={product.images[0].alt}
                        objectPosition={product.images[0].objectPosition}
                        transformOrigin={product.images[0].transformOrigin}
                        scaleClass={product.images[0].scaleClass}
                      />
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={`Remover ${product.name} dos favoritos`}
                    className="absolute top-2.5 right-2.5 inline-flex h-10 w-10 items-center justify-center bg-white/90 text-brand-ink transition-colors hover:bg-white"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] tracking-[0.12em] uppercase text-brand-muted">
                      {product.categoryLabel}
                    </p>
                    <Link
                      to={`/produto/${product.slug}`}
                      className="mt-1 block font-display text-base font-medium text-brand-ink hover:underline"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="tabular-nums text-sm font-semibold text-brand-ink">
                        {formatBRL(product.price)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="tabular-nums text-xs text-brand-muted line-through">
                          {formatBRL(product.compareAtPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-black/10 pt-4">
                    {product.hasSizeVariations ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-brand-muted">
                          Selecione o tamanho
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {product.sizes.map((size) => {
                            const active = currentSize === size;
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() => {
                                  setSelectedSizes((prev) => ({
                                    ...prev,
                                    [product.id]: size,
                                  }));
                                  setSizeErrors((prev) => ({
                                    ...prev,
                                    [product.id]: false,
                                  }));
                                }}
                                className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                                  active
                                    ? 'border-brand-ink bg-brand-ink text-white'
                                    : hasError
                                      ? 'border-red-700/60 text-brand-ink'
                                      : 'border-black/15 text-brand-ink hover:border-brand-ink'
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>
                        {hasError && (
                          <p className="mt-1.5 text-[11px] text-red-700">
                            Escolha um tamanho antes de adicionar.
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-brand-muted">
                        Tamanho: {product.sizes[0]}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => handleMoveToCart(product.id)}
                      className="flex w-full items-center justify-center gap-2 bg-brand-ink px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-black"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Adicionar à sacola</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
