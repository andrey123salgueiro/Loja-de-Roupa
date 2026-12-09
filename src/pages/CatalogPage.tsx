import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { PRODUCTS } from '../data/products';
import {
  filterAndSortProducts,
  type CollectionFilter,
  type PriceRange,
  type SortOption,
} from '../services/catalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { ProductCategory } from '../types/store';
import { ProductCard } from '../components/ProductCard';

const CATEGORY_OPTIONS: { value: 'all' | ProductCategory; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'acessorios', label: 'Acessórios' },
];

const SIZE_OPTIONS = ['all', 'PP', 'P', 'M', 'G', 'GG', 'Único'] as const;

const PRICE_OPTIONS: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'Todas as faixas' },
  { value: 'under-250', label: 'Até R$ 250' },
  { value: '250-500', label: 'R$ 250 – R$ 500' },
  { value: 'over-500', label: 'Acima de R$ 500' },
];

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = (searchParams.get('categoria') as ProductCategory) || 'all';
  const initialCollection = searchParams.get('colecao') || 'all';
  const initialSearch = searchParams.get('busca') || '';

  const [selectedPrice, setSelectedPrice] = useState<PriceRange>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const selectedCategory: 'all' | ProductCategory =
    initialCategory === 'feminino' ||
    initialCategory === 'masculino' ||
    initialCategory === 'acessorios'
      ? initialCategory
      : 'all';

  const selectedCollection: CollectionFilter =
    initialCollection === 'novidades' || initialCollection === 'colecoes'
      ? initialCollection
      : 'all';

  const pageTitle = useMemo(() => {
    if (selectedCategory === 'feminino') return 'Feminino';
    if (selectedCategory === 'masculino') return 'Masculino';
    if (selectedCategory === 'acessorios') return 'Acessórios';
    if (selectedCollection === 'novidades') return 'Novidades';
    if (selectedCollection === 'colecoes') return 'Coleções';
    return 'Catálogo Completo';
  }, [selectedCategory, selectedCollection]);

  useDocumentTitle(
    pageTitle,
    `Explore ${pageTitle.toLowerCase()} em ${STORE_CONFIG.brand.name}.`
  );

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSearchParams({}, { replace: true });
    setSelectedPrice('all');
    setSelectedSize('all');
    setSortBy('featured');
  };

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category: selectedCategory,
        collection: selectedCollection,
        priceRange: selectedPrice,
        size: selectedSize,
        search: initialSearch,
        sortBy,
      }),
    [
      initialSearch,
      selectedCategory,
      selectedCollection,
      selectedPrice,
      selectedSize,
      sortBy,
    ]
  );

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedCollection !== 'all' ||
    selectedPrice !== 'all' ||
    selectedSize !== 'all' ||
    initialSearch.trim().length > 0;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="border-b border-black/10 pb-8">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
          {STORE_CONFIG.catalog.eyebrow}
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.02em] uppercase text-brand-ink sm:text-4xl">
            {pageTitle}
          </h1>
          <p
            aria-live="polite"
            className="tabular-nums text-xs tracking-[0.08em] uppercase text-brand-muted"
          >
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'peça encontrada' : 'peças encontradas'}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-b border-black/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_OPTIONS.map((opt) => {
            const active =
              selectedCategory === opt.value && selectedCollection === 'all';
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  next.delete('colecao');
                  if (opt.value === 'all') next.delete('categoria');
                  else next.set('categoria', opt.value);
                  setSearchParams(next, { replace: true });
                }}
                className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-brand-ink text-white'
                    : 'bg-brand-surface text-brand-ink hover:bg-brand-beige'
                }`}
              >
                {opt.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete('categoria');
              next.set('colecao', 'novidades');
              setSearchParams(next, { replace: true });
            }}
            className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
              selectedCollection === 'novidades'
                ? 'bg-brand-ink text-white'
                : 'bg-brand-surface text-brand-ink hover:bg-brand-beige'
            }`}
          >
            Novidades
          </button>

          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete('categoria');
              next.set('colecao', 'colecoes');
              setSearchParams(next, { replace: true });
            }}
            className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
              selectedCollection === 'colecoes'
                ? 'bg-brand-ink text-white'
                : 'bg-brand-surface text-brand-ink hover:bg-brand-beige'
            }`}
          >
            Coleções
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand-muted"
              strokeWidth={1.6}
            />
            <input
              type="search"
              value={initialSearch}
              onChange={(e) => updateParam('busca', e.target.value)}
              placeholder="Buscar por nome..."
              aria-label="Pesquisar produtos no catálogo"
              className="h-10 w-full border border-black/15 bg-brand-bg pr-3 pl-9 text-xs text-brand-ink placeholder:text-brand-muted focus:border-brand-ink focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2">
            <span className="sr-only">Ordenar por</span>
            <select
              aria-label="Ordenar produtos"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 border border-black/15 bg-brand-bg px-3 text-xs font-medium text-brand-ink focus:border-brand-ink focus:outline-none"
            >
              <option value="featured">Ordenar: Destaques</option>
              <option value="newest">Ordenar: Novidades</option>
              <option value="price-asc">Ordenar: Menor preço</option>
              <option value="price-desc">Ordenar: Maior preço</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => setShowMobileFilters((prev) => !prev)}
            aria-expanded={showMobileFilters}
            className="inline-flex h-10 items-center gap-2 border border-black/15 px-3.5 text-xs font-medium uppercase tracking-[0.1em] text-brand-ink lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
            Filtros
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside
          aria-label="Filtros de catálogo"
          className={`${
            showMobileFilters ? 'block' : 'hidden'
          } space-y-8 border-b border-black/10 pb-8 lg:col-span-3 lg:block lg:border-b-0 lg:border-r lg:pr-8 lg:pb-0`}
        >
          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-ink">
              Faixa de preço
            </h2>
            <div className="mt-3 space-y-2">
              {PRICE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-brand-ink"
                >
                  <input
                    type="radio"
                    name="priceRange"
                    checked={selectedPrice === option.value}
                    onChange={() => setSelectedPrice(option.value)}
                    className="h-4 w-4 accent-[#171717]"
                  />
                  <span
                    className={
                      selectedPrice === option.value
                        ? 'font-medium text-brand-ink'
                        : 'text-brand-muted'
                    }
                  >
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-ink">
              Tamanho
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {SIZE_OPTIONS.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-11 border px-3 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'border-brand-ink bg-brand-ink text-white'
                        : 'border-black/15 bg-brand-bg text-brand-ink hover:border-brand-ink'
                    }`}
                  >
                    {size === 'all' ? 'Todos' : size}
                  </button>
                );
              })}
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.1em] uppercase text-brand-ink underline underline-offset-4 hover:text-brand-muted"
            >
              <X className="h-3.5 w-3.5" />
              Limpar filtros
            </button>
          )}
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-black/10 bg-brand-surface px-6 py-16 text-center">
              <p className="font-display text-lg font-medium text-brand-ink">
                Nenhuma peça corresponde aos filtros selecionados
              </p>
              <p className="mt-2 max-w-md text-sm text-brand-muted">
                Tente remover alguns critérios de preço, tamanho ou termo de busca
                para visualizar mais opções do acervo.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-6 bg-brand-ink px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-black"
              >
                Redefinir filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:gap-x-7 lg:gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
