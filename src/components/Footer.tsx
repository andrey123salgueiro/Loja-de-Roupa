import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';
import { isSafeExternalUrl } from '../utils/validation';

export function Footer() {
  const rawWhatsappUrl = `https://wa.me/${STORE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    STORE_CONFIG.contact.whatsappDefaultMessage
  )}`;
  const safeWhatsappUrl = isSafeExternalUrl(rawWhatsappUrl)
    ? rawWhatsappUrl
    : '/contato';

  return (
    <footer className="border-t border-black/10 bg-brand-surface text-brand-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-display text-lg font-semibold tracking-[0.18em] text-brand-ink"
            >
              {STORE_CONFIG.brand.wordmark}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-muted">
              {STORE_CONFIG.brand.footerDescription}
            </p>
            <p className="mt-6 text-xs text-brand-muted">
              {STORE_CONFIG.shipping.deliverySummary}
            </p>
            <p className="mt-2 text-xs text-brand-muted">
              {STORE_CONFIG.shipping.exchangeSummary}
            </p>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-ink">
              Categorias
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-muted">
              <li>
                <Link to="/produtos" className="transition-colors hover:text-brand-ink">
                  Todo o catálogo
                </Link>
              </li>
              {STORE_CONFIG.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-brand-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-ink">
              Institucional
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-muted">
              {STORE_CONFIG.footer.institutionalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-brand-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service & Social */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-ink">
              Atendimento
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-muted">
              <li>
                <a
                  href={`mailto:${STORE_CONFIG.contact.email}`}
                  className="transition-colors hover:text-brand-ink"
                >
                  {STORE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={safeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand-ink"
                >
                  WhatsApp: {STORE_CONFIG.contact.phone}
                </a>
              </li>
              <li>{STORE_CONFIG.contact.hours}</li>
              <li>{STORE_CONFIG.contact.location}</li>
            </ul>

            <h3 className="mt-7 text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-ink">
              Redes sociais
            </h3>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-brand-muted">
              {STORE_CONFIG.social
                .filter((network) => isSafeExternalUrl(network.href))
                .map((network) => (
                  <a
                    key={network.label}
                    href={network.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-brand-ink"
                  >
                    {network.label}
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-black/10 pt-6 text-xs text-brand-muted sm:flex-row sm:items-center">
          <p>{STORE_CONFIG.brand.copyright}</p>
          <p>{STORE_CONFIG.brand.agencyLabel}</p>
        </div>
      </div>
    </footer>
  );
}
