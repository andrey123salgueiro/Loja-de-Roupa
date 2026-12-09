import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS } from '../data/products';
import {
  loadPersistedCart,
  loadPersistedFavorites,
  savePersistedCart,
  savePersistedFavorites,
} from '../services/storage';
import type { CartItem, Product } from '../types/store';

interface StoreContextValue {
  cart: CartItem[];
  favorites: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  toastMessage: string | null;
  cartCount: number;
  cartSubtotal: number;
  favoritesCount: number;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  addToCart: (
    product: Product,
    size: string,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, quantity: number) => void;
  updateCartSize: (productId: string, oldSize: string, newSize: string) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadPersistedCart(PRODUCTS)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadPersistedFavorites(PRODUCTS)
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    savePersistedCart(cart);
  }, [cart]);

  useEffect(() => {
    savePersistedFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const addToCart = useCallback(
    (product: Product, size: string, quantity = 1, openDrawer = true) => {
      const validSize = product.sizes.includes(size)
        ? size
        : product.sizes[0] || 'Único';
      const safeQty = Math.min(99, Math.max(1, Math.floor(quantity)));

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.size === validSize
        );
        if (existingIndex > -1) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: Math.min(99, item.quantity + safeQty) }
              : item
          );
        }
        const nextItem: CartItem = {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          categoryLabel: product.categoryLabel,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          image: product.images[0],
          size: validSize,
          availableSizes: product.sizes,
          quantity: safeQty,
        };
        return [...prev, nextItem];
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        setToastMessage(`${product.name} (${validSize}) adicionado à sacola.`);
      }
    },
    []
  );

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  }, []);

  const updateCartQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      const safeQty = Math.floor(quantity);
      if (safeQty <= 0) {
        removeFromCart(productId, size);
        return;
      }
      const clampedQty = Math.min(99, safeQty);
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: clampedQty }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const updateCartSize = useCallback(
    (productId: string, oldSize: string, newSize: string) => {
      if (oldSize === newSize) return;
      setCart((prev) => {
        const current = prev.find(
          (item) => item.productId === productId && item.size === oldSize
        );
        if (!current || !current.availableSizes.includes(newSize)) return prev;

        const targetExists = prev.find(
          (item) => item.productId === productId && item.size === newSize
        );
        if (targetExists) {
          return prev
            .filter(
              (item) => !(item.productId === productId && item.size === oldSize)
            )
            .map((item) =>
              item.productId === productId && item.size === newSize
                ? {
                    ...item,
                    quantity: Math.min(99, item.quantity + current.quantity),
                  }
                : item
            );
        }
        return prev.map((item) =>
          item.productId === productId && item.size === oldSize
            ? { ...item, size: newSize }
            : item
        );
      });
    },
    []
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleFavorite = useCallback((productId: string) => {
    const existsInCatalog = PRODUCTS.some((p) => p.id === productId);
    if (!existsInCatalog) return;

    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        setToastMessage('Removido dos favoritos.');
        return prev.filter((id) => id !== productId);
      }
      setToastMessage('Salvo nos favoritos.');
      return [...prev, productId];
    });
  }, []);

  const isFavorite = useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const openCart = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openSearch = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsCartOpen(false);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openMobileMenu = useCallback(() => {
    setIsCartOpen(false);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      favorites,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      toastMessage,
      cartCount,
      cartSubtotal,
      favoritesCount: favorites.length,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openMobileMenu,
      closeMobileMenu,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      updateCartSize,
      clearCart,
      toggleFavorite,
      isFavorite,
      showToast,
    }),
    [
      cart,
      favorites,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      toastMessage,
      cartCount,
      cartSubtotal,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openMobileMenu,
      closeMobileMenu,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      updateCartSize,
      clearCart,
      toggleFavorite,
      isFavorite,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore deve ser usado dentro de StoreProvider');
  }
  return ctx;
}
