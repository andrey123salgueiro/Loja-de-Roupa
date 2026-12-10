import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useDialogFocus } from '../hooks/useDialogFocus';

export function Header() {
  const { pathname, search } = useLocation();
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const {
    cartCount,
    favoritesCount,
    isMobileMenuOpen,
    openCart,
    openSearch,
    openMobileMenu,
    closeMobileMenu,
  } = useStore();

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, search, closeMobileMenu]);

  useEscapeKey(isMobileMenuOpen, closeMobileMenu);
  useBodyScrollLock(isMobileMenuOpen);
  useDialogFocus(isMobileMenuOpen, mobileDrawerRef, true);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [openSearch]);

  const currentUrl = `${pathname}${search}`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/10 bg-brand-bg/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-10">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Abrir menu de navegação"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center text-brand-ink transition-colors hover:bg-brand-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <Link
              to="/"
              className="font-display text-lg font-semibold tracking-[0.18em] text-brand-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink"
            >
              {STORE_CONFIG.brand.logoImageUrl ? (
                <img
                  src={STORE_CONFIG.brand.logoImageUrl}
                  alt={STORE_CONFIG.brand.name}
                  className="h-6 w-auto object-contain"
                />
              ) : (
                STORE_CONFIG.brand.wordmark
              )}
            </Link>
          </div>

          <nav
            aria-label="Categorias principais"
            className="hidden lg:flex items-center gap-7"
          >
            {STORE_CONFIG.navigation.map((item) => {
              const isActive = currentUrl === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink ${
                    isActive
                      ? 'text-brand-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand-ink'
                      : 'text-brand-muted hover:text-brand-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Pesquisar produtos"
              className="inline-flex h-10 w-10 items-center justify-center text-brand-ink transition-colors hover:bg-brand-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/favoritos"
              aria-label={`Favoritos (${favoritesCount} itens)`}
              className="relative inline-flex h-10 w-10 items-center justify-center text-brand-ink transition-colors hover:bg-brand-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {favoritesCount > 0 && (
                <span className="tabular-nums absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center bg-brand-ink px-1 text-[10px] font-medium leading-none text-white">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir sacola (${cartCount} itens)`}
              className="inline-flex h-10 items-center gap-2 px-2.5 text-brand-ink transition-colors hover:bg-brand-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              <span className="tabular-nums text-xs font-medium tracking-wider">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={closeMobileMenu}
          />
          <div
            ref={mobileDrawerRef}
            className="relative flex h-full w-full max-w-xs flex-col bg-brand-bg p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 pb-4">
              <span className="font-display text-base font-semibold tracking-[0.18em] text-brand-ink">
                {STORE_CONFIG.brand.wordmark}
              </span>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Fechar menu"
                className="inline-flex h-11 w-11 items-center justify-center text-brand-ink hover:bg-brand-surface"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1" aria-label="Menu móvel">
              <Link
                to="/produtos"
                className="border-b border-black/5 py-3 text-base font-medium text-brand-ink"
              >
                Catálogo completo
              </Link>
              {STORE_CONFIG.navigation.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="border-b border-black/5 py-3 text-base font-medium text-brand-ink"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/favoritos"
                className="flex items-center justify-between border-b border-black/5 py-3 text-base font-medium text-brand-ink"
              >
                <span>Favoritos</span>
                <span className="tabular-nums text-sm text-brand-muted">
                  {favoritesCount}
                </span>
              </Link>
              <Link
                to="/sobre"
                className="border-b border-black/5 py-3 text-base text-brand-muted"
              >
                {STORE_CONFIG.catalog.aboutNavLabel}
              </Link>
              <Link to="/contato" className="py-3 text-base text-brand-muted">
                Contato
              </Link>
            </nav>

            <div className="mt-auto border-t border-black/10 pt-6">
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  openSearch();
                }}
                className="flex w-full items-center justify-center gap-2 border border-brand-ink px-4 py-3 text-xs font-medium tracking-[0.12em] uppercase text-brand-ink"
              >
                <Search className="h-4 w-4" strokeWidth={1.6} />
                Pesquisar peças
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
