import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { calculateShippingSummary } from '../services/checkout';
import { formatBRL } from '../utils/format';
import { useStore } from '../context/StoreContext';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const navigate = useNavigate();
  const drawerRef = useRef<HTMLElement>(null);
  const {
    cart,
    isCartOpen,
    cartCount,
    cartSubtotal,
    closeCart,
    removeFromCart,
    updateCartQuantity,
    updateCartSize,
  } = useStore();

  useEscapeKey(isCartOpen, closeCart);
  useBodyScrollLock(isCartOpen);
  useDialogFocus(isCartOpen, drawerRef, true);

  if (!isCartOpen) return null;

  const shippingSummary = calculateShippingSummary(
    cartSubtotal,
    cartCount,
    'standard',
    STORE_CONFIG.shipping
  );

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
    >
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={closeCart}
      />

      <aside
        ref={drawerRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-brand-bg shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <div className="flex items-baseline gap-2">
            <h2 className="font-display text-base font-semibold tracking-[0.12em] uppercase text-brand-ink">
              Sacola
            </h2>
            <span className="tabular-nums text-xs text-brand-muted">
              ({cartCount} {cartCount === 1 ? 'item' : 'itens'})
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar sacola"
            className="inline-flex h-11 w-11 items-center justify-center text-brand-ink transition-colors hover:bg-brand-surface focus-visible:outline-2 focus-visible:outline-brand-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="border-b border-black/10 bg-brand-surface px-6 py-3.5">
            <p className="text-xs text-brand-ink">
              {shippingSummary.remainingForFreeShipping === 0 ? (
                'Você atingiu o valor para entrega padrão gratuita.'
              ) : (
                <>
                  Faltam{' '}
                  <span className="tabular-nums font-medium">
                    {formatBRL(shippingSummary.remainingForFreeShipping)}
                  </span>{' '}
                  para entrega padrão gratuita.
                </>
              )}
            </p>
            <div className="mt-2 h-1 w-full bg-black/10">
              <div
                className="h-full bg-brand-ink transition-all duration-300"
                style={{ width: `${shippingSummary.freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center bg-brand-surface text-brand-muted">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="mt-5 font-display text-base font-medium text-brand-ink">
                Sua sacola está vazia
              </p>
              <p className="mt-2 max-w-[26ch] text-sm text-brand-muted">
                Explore as peças essenciais da coleção atual e salve suas escolhas.
              </p>
              <Link
                to="/produtos"
                onClick={closeCart}
                className="mt-6 inline-flex items-center justify-center bg-brand-ink px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-black"
              >
                Explorar catálogo
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-black/10">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 py-5 first:pt-0"
                >
                  <Link
                    to={`/produto/${item.slug}`}
                    onClick={closeCart}
                    className="h-28 w-22 shrink-0 overflow-hidden bg-brand-surface"
                  >
                    <SafeImage
                      src={item.image.src}
                      alt={item.image.alt}
                      objectPosition={item.image.objectPosition}
                      transformOrigin={item.image.transformOrigin}
                      scaleClass={item.image.scaleClass}
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-brand-muted">
                          {item.categoryLabel}
                        </p>
                        <Link
                          to={`/produto/${item.slug}`}
                          onClick={closeCart}
                          className="mt-0.5 block text-sm font-medium text-brand-ink hover:underline"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.size)}
                        aria-label={`Remover ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center text-brand-muted transition-colors hover:text-brand-ink"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {item.availableSizes.length > 1 ? (
                          <label className="flex items-center gap-1.5 text-xs text-brand-muted">
                            <span>Tam:</span>
                            <select
                              aria-label={`Tamanho de ${item.name}`}
                              value={item.size}
                              onChange={(e) =>
                                updateCartSize(
                                  item.productId,
                                  item.size,
                                  e.target.value
                                )
                              }
                              className="border border-black/15 bg-brand-bg px-2 py-1 text-xs font-medium text-brand-ink focus:border-brand-ink focus:outline-none"
                            >
                              {item.availableSizes.map((sizeOption) => (
                                <option key={sizeOption} value={sizeOption}>
                                  {sizeOption}
                                </option>
                              ))}
                            </select>
                          </label>
                        ) : (
                          <span className="text-xs text-brand-muted">
                            Tam: {item.size}
                          </span>
                        )}

                        <div className="inline-flex items-center border border-black/15">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(
                                item.productId,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            aria-label="Diminuir quantidade"
                            className="inline-flex h-8 w-8 items-center justify-center text-brand-ink hover:bg-brand-surface"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-medium text-brand-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(
                                item.productId,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            aria-label="Aumentar quantidade"
                            className="inline-flex h-8 w-8 items-center justify-center text-brand-ink hover:bg-brand-surface"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <p className="tabular-nums text-sm font-medium text-brand-ink">
                        {formatBRL(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-black/10 bg-brand-bg px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-brand-muted">
                <span>Subtotal</span>
                <span className="tabular-nums text-brand-ink">
                  {formatBRL(shippingSummary.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-brand-muted">
                <span>Entrega estimada</span>
                <span className="tabular-nums text-brand-ink">
                  {shippingSummary.shippingCost === 0
                    ? 'Grátis'
                    : formatBRL(shippingSummary.shippingCost)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-black/10 pt-3 text-base font-semibold text-brand-ink">
                <span>Total estimado</span>
                <span className="tabular-nums">
                  {formatBRL(shippingSummary.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-5 flex w-full items-center justify-center bg-brand-ink px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-black"
            >
              FINALIZAR PEDIDO
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
