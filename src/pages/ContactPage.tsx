import { useState, type FormEvent } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { sanitizeSingleLine } from '../utils/format';
import { isSafeExternalUrl, isValidEmail } from '../utils/validation';

export function ContactPage() {
  useDocumentTitle('Contato', `Canais de atendimento ${STORE_CONFIG.brand.name}.`);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const rawWhatsappUrl = `https://wa.me/${STORE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    STORE_CONFIG.contact.whatsappDefaultMessage
  )}`;
  const safeWhatsappUrl = isSafeExternalUrl(rawWhatsappUrl) ? rawWhatsappUrl : '#';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeSingleLine(name, 100);
    const cleanEmail = sanitizeSingleLine(email, 120);
    const cleanMessage = message.trim().slice(0, 1000);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError('Preencha nome, e-mail e mensagem para enviar.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setError('Informe um endereço de e-mail válido.');
      return;
    }

    setError(null);
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b border-black/10 pb-8">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
          ATENDIMENTO
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-brand-ink sm:text-4xl">
          CONTATO
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="text-sm leading-relaxed text-brand-muted">
            Nossa equipe auxilia em dúvidas sobre numeração, medidas das peças,
            prazos estimados e solicitações de troca.
          </p>

          <div className="space-y-4 border-t border-black/10 pt-6 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-brand-ink">E-mail</p>
                <a
                  href={`mailto:${STORE_CONFIG.contact.email}`}
                  className="text-brand-muted hover:text-brand-ink"
                >
                  {STORE_CONFIG.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink"
                strokeWidth={1.6}
              />
              <div>
                <p className="font-medium text-brand-ink">WhatsApp</p>
                <a
                  href={safeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-muted underline underline-offset-4 hover:text-brand-ink"
                >
                  {STORE_CONFIG.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-brand-ink">Horário</p>
                <p className="text-brand-muted">{STORE_CONFIG.contact.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-brand-ink">Endereço demonstrativo</p>
                <p className="text-brand-muted">{STORE_CONFIG.contact.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-black/10 bg-brand-surface p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-lg font-medium text-brand-ink">
            Enviar mensagem
          </h2>
          <p className="mt-1 text-xs text-brand-muted">
            Formulário demonstrativo com validação local de campos.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium text-brand-ink"
              >
                Nome
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 h-11 w-full border border-black/15 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-brand-ink"
              >
                E-mail
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 h-11 w-full border border-black/15 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-brand-ink"
              >
                Mensagem
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full border border-black/15 bg-brand-bg p-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-700">
                {error}
              </p>
            )}

            {sent && (
              <div
                role="status"
                className="flex items-center gap-2 border border-black/15 bg-brand-bg p-3 text-xs text-brand-ink"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>
                  Mensagem validada nesta demonstração local (nenhum e-mail
                  externo foi disparado).
                </span>
              </div>
            )}

            <button
              type="submit"
              className="bg-brand-ink px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-black"
            >
              Enviar mensagem
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
