import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { PRODUCTS } from '../data/products';
import { findProductBySlug, findRelatedProducts } from '../services/catalog';
import { formatBRL } from '../utils/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? findProductBySlug(PRODUCTS, slug) : undefined;
  const { addToCart, toggleFavorite, isFavorite } = useStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const feedbackTimerRef = useRef<number | null>(null);

  useDocumentTitle(
    product ? product.name : 'Peça não encontrada',
    product?.description
  );

  useEffect(() => {
    setSelectedImageIndex(0);
    setQuantity(1);
    setSizeError(null);
    setAddedFeedback(false);
    if (product && !product.hasSizeVariations) {
      setSelectedSize(product.sizes[0] || 'Único');
    } else {
      setSelectedSize(null);
    }
  }, [slug, product]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-24 text-center sm:px-6 lg:px-10">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
          Peça não encontrada
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-brand-ink">
          Este produto não está disponível no momento
        </h1>
        <Link
          to="/produtos"
          className="mt-6 inline-flex items-center justify-center bg-brand-ink px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-black"
        >
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  const related = findRelatedProducts(PRODUCTS, product, 4);
  const favorited = isFavorite(product.id);
  const activeImage = product.images[selectedImageIndex] || product.images[0];

  const handleAddToBag = () => {
    if (product.hasSizeVariations && !selectedSize) {
      setSizeError('Selecione um tamanho antes de adicionar à sacola.');
      return;
    }

    const sizeToUse = selectedSize || product.sizes[0] || 'Único';
    addToCart(product, sizeToUse, quantity, true);
    setSizeError(null);
    setAddedFeedback(true);

    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setAddedFeedback(false);
    }, 2000);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <nav
        aria-label="Caminho de navegação"
        className="mb-8 flex items-center gap-2 text-xs text-brand-muted"
      >
        <Link to="/" className="hover:text-brand-ink">
          Início
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/produtos?categoria=${product.category}`}
          className="hover:text-brand-ink"
        >
          {product.categoryLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-brand-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            {product.images.length > 1 && (
              <div className="order-2 flex gap-3 sm:order-1 sm:col-span-2 sm:flex-col">
                {product.images.map((img, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    aria-label={`Visualizar imagem ${idx + 1} de ${product.name}`}
                    className={`aspect-[3/4] w-20 overflow-hidden border bg-brand-surface transition-colors sm:w-full ${
                      selectedImageIndex === idx
                        ? 'border-brand-ink'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.alt}
                      objectPosition={img.objectPosition}
                      transformOrigin={img.transformOrigin}
                      scaleClass={img.scaleClass}
                    />
                  </button>
                ))}
              </div>
            )}

            <div
              className={`order-1 aspect-[3/4] w-full overflow-hidden bg-brand-surface sm:order-2 ${
                product.images.length > 1 ? 'sm:col-span-10' : 'sm:col-span-12'
              }`}
            >
              <SafeImage
                src={activeImage.src}
                alt={activeImage.alt}
                loading="eager"
                objectPosition={activeImage.objectPosition}
                transformOrigin={activeImage.transformOrigin}
                scaleClass={activeImage.scaleClass}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-brand-muted">
              <span>{product.categoryLabel}</span>
              {product.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-brand-ink">
                    {product.badge === 'PROMO' ? 'Oferta sazonal' : 'Lançamento'}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-2xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="tabular-nums text-xl font-semibold text-brand-ink">
                {formatBRL(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="tabular-nums text-sm text-brand-muted line-through">
                  {formatBRL(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-brand-muted">
              {product.description}
            </p>

            <div className="mt-7 border-t border-black/10 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-ink">
                  {product.hasSizeVariations ? 'Tamanho *' : 'Tamanho'}
                </span>
                {selectedSize && (
                  <span className="text-xs text-brand-muted">
                    Selecionado: {selectedSize}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(null);
                      }}
                      className={`min-w-12 border px-4 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-brand-ink bg-brand-ink text-white'
                          : sizeError
                            ? 'border-red-700/60 bg-brand-bg text-brand-ink hover:border-brand-ink'
                            : 'border-black/20 bg-brand-bg text-brand-ink hover:border-brand-ink'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <p
                  role="alert"
                  className="mt-2.5 flex items-center gap-1.5 text-xs text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{sizeError}</span>
                </p>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 items-center border border-black/20">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Diminuir quantidade"
                    className="inline-flex h-full w-11 items-center justify-center text-brand-ink hover:bg-brand-surface"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="tabular-nums w-10 text-center text-sm font-medium text-brand-ink">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    aria-label="Aumentar quantidade"
                    className="inline-flex h-full w-11 items-center justify-center text-brand-ink hover:bg-brand-surface"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-brand-ink px-6 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.6} />
                      <span>ADICIONADO</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
                      <span>ADICIONAR À SACOLA</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 border border-black/20 bg-brand-bg px-6 text-xs font-medium tracking-[0.16em] uppercase text-brand-ink transition-colors hover:border-brand-ink hover:bg-brand-surface"
              >
                <Heart
                  className="h-4 w-4"
                  strokeWidth={1.6}
                  fill={favorited ? 'currentColor' : 'none'}
                />
                <span>{favorited ? 'SALVO NOS FAVORITOS' : 'FAVORITAR'}</span>
              </button>
            </div>

            <div className="mt-8 space-y-4 border-t border-black/10 pt-6 text-sm">
              <div>
                <h2 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-ink">
                  Detalhes da peça
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-brand-muted">
                  {product.details.map((detail) => (
                    <li key={detail}>— {detail}</li>
                  ))}
                  <li>— Composição: {product.composition}</li>
                </ul>
              </div>

              <div className="space-y-3 border-t border-black/10 pt-5 text-xs text-brand-muted">
                <div className="flex items-start gap-3">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" strokeWidth={1.5} />
                  <div>
                    <p className="font-medium text-brand-ink">Entrega nacional</p>
                    <p className="mt-0.5 leading-relaxed">
                      {STORE_CONFIG.shipping.deliverySummary} Entrega padrão
                      gratuita acima de{' '}
                      <span className="tabular-nums">
                        {formatBRL(STORE_CONFIG.shipping.freeShippingThreshold)}
                      </span>
                      .
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RefreshCw
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-medium text-brand-ink">Troca simplificada</p>
                    <p className="mt-0.5 leading-relaxed">
                      {STORE_CONFIG.shipping.exchangeSummary}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-black/10 pt-14">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
              COMBINE COM
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-brand-ink">
              PEÇAS RELACIONADAS
            </h2>
          </div>
          <Link
            to="/produtos"
            className="text-xs font-medium tracking-[0.12em] uppercase text-brand-ink underline underline-offset-4 hover:text-brand-muted"
          >
            Ver catálogo
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
