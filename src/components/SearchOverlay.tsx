import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { filterAndSortProducts } from '../services/catalog';
import { formatBRL } from '../utils/format';
import { useStore } from '../context/StoreContext';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { SafeImage } from './SafeImage';

export function SearchOverlay() {
  const navigate = useNavigate();
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEscapeKey(isSearchOpen, closeSearch);
  useBodyScrollLock(isSearchOpen);
  useDialogFocus(isSearchOpen, overlayRef, false);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
    setQuery('');
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    if (!query.trim()) return PRODUCTS.slice(0, 4);
    return filterAndSortProducts(PRODUCTS, {
      category: 'all',
      collection: 'all',
      priceRange: 'all',
      size: 'all',
      search: query,
      sortBy: 'featured',
    }).slice(0, 4);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    navigate(trimmed ? `/produtos?busca=${encodeURIComponent(trimmed)}` : '/produtos');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar produtos"
    >
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={closeSearch}
      />

      <div
        ref={overlayRef}
        className="relative z-10 border-b border-black/10 bg-brand-bg px-4 py-6 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1200px]">
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 border-b border-brand-ink pb-3"
          >
            <Search className="h-5 w-5 shrink-0 text-brand-muted" strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por peça, categoria ou material..."
              aria-label="Campo de busca de produtos"
              className="w-full bg-transparent text-base text-brand-ink placeholder:text-brand-muted focus:outline-none sm:text-lg"
            />
            {query.trim() && (
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-brand-ink px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-white whitespace-nowrap shrink-0 hover:bg-black"
              >
                Buscar
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Fechar pesquisa"
              className="inline-flex h-10 w-10 items-center justify-center text-brand-ink hover:bg-brand-surface shrink-0"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </form>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-brand-muted">
                {query.trim() ? 'Resultados sugeridos' : 'Destaques da temporada'}
              </p>
              <Link
                to={
                  query.trim()
                    ? `/produtos?busca=${encodeURIComponent(query.trim())}`
                    : '/produtos'
                }
                onClick={closeSearch}
                className="text-xs font-medium text-brand-ink underline underline-offset-4"
              >
                Ver catálogo completo
              </Link>
            </div>

            {matches.length === 0 ? (
              <p className="py-8 text-sm text-brand-muted">
                Nenhuma peça encontrada para "{query}". Tente outro termo ou navegue pelo catálogo.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {matches.map((product) => (
                  <Link
                    key={product.id}
                    to={`/produto/${product.slug}`}
                    onClick={closeSearch}
                    className="group flex min-w-0 flex-col"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-brand-surface">
                      <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                        <SafeImage
                          src={product.images[0].src}
                          alt={product.images[0].alt}
                          objectPosition={product.images[0].objectPosition}
                          transformOrigin={product.images[0].transformOrigin}
                          scaleClass={product.images[0].scaleClass}
                        />
                      </div>
                    </div>
                    <p className="mt-2.5 text-sm font-medium text-brand-ink">
                      {product.name}
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="tabular-nums text-xs font-semibold text-brand-ink">
                        {formatBRL(product.price)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="tabular-nums text-[11px] text-brand-muted line-through">
                          {formatBRL(product.compareAtPrice)}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
