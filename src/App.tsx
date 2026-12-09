import { useEffect } from 'react';
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { STORE_CONFIG } from './config/store';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { ToastNotice } from './components/ToastNotice';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';

function ThemeSynchronizer() {
  useEffect(() => {
    const root = document.documentElement;
    const { colors, fonts } = STORE_CONFIG.theme;
    root.style.setProperty('--color-bg', colors.white);
    root.style.setProperty('--color-ink', colors.black);
    root.style.setProperty('--color-beige', colors.beige);
    root.style.setProperty('--color-surface', colors.lightGray);
    root.style.setProperty('--color-muted', colors.secondaryText);
    root.style.setProperty('--font-display', fonts.display);
    root.style.setProperty('--font-body', fonts.body);
  }, []);

  return null;
}

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

function NotFoundPage() {
  useDocumentTitle('Página não encontrada');

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-brand-ink">
        Página não encontrada
      </h1>
      <p className="mt-3 text-sm text-brand-muted">
        O endereço acessado não existe ou foi movido.
      </p>
      <Link
        to="/produtos"
        className="mt-7 inline-flex items-center justify-center bg-brand-ink px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white"
      >
        Ir para o catálogo
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ThemeSynchronizer />
        <ScrollToTop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-brand-ink focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Pular para o conteúdo principal
        </a>
        <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
          <Header />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/produtos" element={<CatalogPage />} />
              <Route path="/produto/:slug" element={<ProductDetailPage />} />
              <Route path="/favoritos" element={<FavoritesPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/sobre" element={<AboutPage />} />
              <Route path="/contato" element={<ContactPage />} />
              <Route path="/institucional/:slug" element={<PolicyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <ToastNotice />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
