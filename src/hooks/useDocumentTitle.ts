import { useEffect } from 'react';
import { STORE_CONFIG } from '../config/store';

export function useDocumentTitle(pageTitle?: string, description?: string) {
  useEffect(() => {
    const { name, tagline } = STORE_CONFIG.brand;
    document.title = pageTitle ? `${pageTitle} — ${name}` : `${name} — ${tagline}`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || tagline);
    }
  }, [pageTitle, description]);
}
