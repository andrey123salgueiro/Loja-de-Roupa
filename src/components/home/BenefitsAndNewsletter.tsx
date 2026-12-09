import { useState, type FormEvent } from 'react';
import {
  Check,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '../../config/store';
import { saveNewsletterSubscription } from '../../services/storage';
import { sanitizeSingleLine } from '../../utils/format';
import { isValidEmail } from '../../utils/validation';

const BENEFIT_ICONS = {
  shipping: Truck,
  payment: ShieldCheck,
  exchange: RefreshCw,
  support: MessageSquare,
} as const;

export function BenefitsAndNewsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeSingleLine(email, 120);

    if (!cleaned) {
      setError('Informe um endereço de e-mail.');
      return;
    }
    if (!isValidEmail(cleaned)) {
      setError('Digite um e-mail válido (exemplo@dominio.com).');
      return;
    }

    saveNewsletterSubscription(cleaned);
    setError(null);
    setSubmittedEmail(cleaned);
    setEmail('');
  };

  return (
    <>
      {/* Benefits Strip */}
      <section
        aria-label="Diferenciais da loja"
        className="border-y border-black/10 bg-brand-bg"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-black/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STORE_CONFIG.benefits.map((benefit) => {
            const Icon =
              BENEFIT_ICONS[benefit.id as keyof typeof BENEFIT_ICONS] ?? Truck;
            return (
              <div
                key={benefit.id}
                className="flex flex-col gap-2.5 px-6 py-8 sm:border-b sm:border-black/10 lg:border-b-0 lg:px-8"
              >
                <Icon
                  className="h-5 w-5 text-brand-ink"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="mt-1 font-display text-xs font-semibold tracking-[0.14em] uppercase text-brand-ink">
                  {benefit.title}
                </h3>
                <p className="text-xs leading-relaxed text-brand-muted">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-brand-bg">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-3xl">
              {STORE_CONFIG.newsletter.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
              {STORE_CONFIG.newsletter.description}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Endereço de e-mail
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={STORE_CONFIG.newsletter.placeholder}
                aria-invalid={Boolean(error)}
                className="h-12 flex-1 border border-black/20 bg-brand-bg px-4 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-ink focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 bg-brand-ink px-8 text-xs font-medium tracking-[0.16em] uppercase text-white whitespace-nowrap shrink-0 transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
              >
                {STORE_CONFIG.newsletter.ctaLabel}
              </button>
            </form>

            {error && (
              <p role="alert" className="mt-3 text-xs text-red-700">
                {error}
              </p>
            )}

            {submittedEmail && (
              <div
                role="status"
                className="mt-4 inline-flex items-center gap-2 border border-black/15 bg-brand-surface px-4 py-2.5 text-xs text-brand-ink"
              >
                <Check className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>
                  E-mail <strong>{submittedEmail}</strong> salvo nesta demonstração
                  local (sem envio a servidor externo).
                </span>
              </div>
            )}

            <p className="mt-4 text-[11px] text-brand-muted">
              {STORE_CONFIG.newsletter.demoNotice}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
