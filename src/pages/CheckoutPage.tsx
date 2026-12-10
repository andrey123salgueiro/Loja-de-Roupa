import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Lock } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  buildCheckoutDraftPayload,
  calculateShippingSummary,
  type CheckoutDraftPayload,
  type DeliveryMethod,
} from '../services/checkout';
import { formatBRL, sanitizeSingleLine } from '../utils/format';
import { isValidCep, isValidEmail, isValidPhone } from '../utils/validation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

export function CheckoutPage() {
  useDocumentTitle('Revisão do Pedido', 'Etapa demonstrativa de revisão de pedido.');

  const { cart, cartCount, cartSubtotal, clearCart } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [address, setAddress] = useState('');
  const [cityState, setCityState] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [formError, setFormError] = useState<string | null>(null);
  const [draftPreview, setDraftPreview] = useState<CheckoutDraftPayload | null>(
    null
  );

  const shippingSummary = calculateShippingSummary(
    cartSubtotal,
    cartCount,
    deliveryMethod,
    STORE_CONFIG.shipping
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeSingleLine(name, 100);
    const cleanEmail = sanitizeSingleLine(email, 120);
    const cleanPhone = sanitizeSingleLine(phone, 24);
    const cleanCep = sanitizeSingleLine(zipCode, 12);
    const cleanAddress = sanitizeSingleLine(address, 160);
    const cleanCity = sanitizeSingleLine(cityState, 80);

    if (!cleanName || !cleanEmail || !cleanAddress || !cleanCity) {
      setFormError(
        'Preencha os campos obrigatórios de contato e endereço para visualizar a revisão.'
      );
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setFormError('Informe um e-mail válido.');
      return;
    }

    if (!isValidPhone(cleanPhone)) {
      setFormError('Informe um telefone válido ou deixe o campo em branco.');
      return;
    }

    if (!isValidCep(cleanCep)) {
      setFormError('Informe um CEP válido no formato 00000-000.');
      return;
    }

    const payload = buildCheckoutDraftPayload({
      cart,
      customer: {
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone || undefined,
        zipCode: cleanCep || undefined,
        address: cleanAddress,
        cityState: cleanCity,
      },
      deliveryMethod,
      showroomLocation: STORE_CONFIG.contact.location,
      rules: STORE_CONFIG.shipping,
    });

    setFormError(null);
    setDraftPreview(payload);
  };

  if (draftPreview) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="border border-black/15 bg-brand-surface p-8 sm:p-10">
          <div className="flex items-center gap-3 text-brand-ink">
            <Info className="h-5 w-5 shrink-0" strokeWidth={1.6} />
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">
              Pré-visualização de checkout · Integração pendente
            </p>
          </div>

          <h1 className="mt-4 font-display text-2xl font-semibold text-brand-ink sm:text-3xl">
            Dados prontos para envio ao gateway
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-brand-muted">
            {STORE_CONFIG.checkout.disclaimer} Sua sacola permanece preservada
            até que um provedor de pagamentos seja conectado em produção.
          </p>

          <dl className="mt-6 space-y-2.5 border-y border-black/10 py-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-brand-muted">Responsável</dt>
              <dd className="font-medium text-brand-ink">
                {draftPreview.customer.name}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-muted">E-mail</dt>
              <dd className="text-brand-ink">{draftPreview.customer.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-muted">Entrega selecionada</dt>
              <dd className="text-right text-brand-ink">
                {draftPreview.deliveryLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-muted">Quantidade de peças</dt>
              <dd className="tabular-nums text-brand-ink">
                {draftPreview.summary.itemsCount}
              </dd>
            </div>
            <div className="flex justify-between gap-4 pt-2 font-semibold text-brand-ink">
              <dt>Total estimado (pré-pagamento)</dt>
              <dd className="tabular-nums">
                {formatBRL(draftPreview.summary.estimatedTotal)}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setDraftPreview(null)}
              className="inline-flex items-center justify-center bg-brand-ink px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-black"
            >
              Editar dados
            </button>
            <Link
              to="/produtos"
              className="inline-flex items-center justify-center border border-black/20 bg-brand-bg px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-brand-ink transition-colors hover:border-brand-ink"
            >
              Continuar explorando
            </Link>
            <button
              type="button"
              onClick={() => {
                clearCart();
                setDraftPreview(null);
              }}
              className="inline-flex items-center justify-center border border-black/15 px-5 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-brand-muted transition-colors hover:text-brand-ink"
            >
              Esvaziar sacola
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
          {STORE_CONFIG.checkout.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-brand-ink">
          Sua sacola está vazia
        </h1>
        <p className="mt-2 text-sm text-brand-muted">
          Adicione peças do catálogo antes de avançar para a revisão do pedido.
        </p>
        <Link
          to="/produtos"
          className="mt-7 inline-flex items-center justify-center bg-brand-ink px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white"
        >
          Ver catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Link
        to="/produtos"
        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-brand-muted hover:text-brand-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Continuar comprando
      </Link>

      <div className="mt-6 border-b border-black/10 pb-6">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
          {STORE_CONFIG.checkout.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-brand-ink">
          {STORE_CONFIG.checkout.title}
        </h1>
      </div>

      <div className="mt-6 flex items-start gap-3 border border-black/15 bg-brand-surface p-4 text-xs leading-relaxed text-brand-ink">
        <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />
        <p>
          <strong>Demonstração visual sem transação financeira:</strong>{' '}
          {STORE_CONFIG.checkout.disclaimer}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <form onSubmit={handleSubmit} noValidate className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] uppercase text-brand-ink">
              1. Dados de identificação
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-brand-ink"
                >
                  Nome completo *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Mariana Albuquerque"
                  className="mt-1.5 h-11 w-full border border-black/20 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-medium text-brand-ink"
                >
                  E-mail *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@exemplo.com"
                  className="mt-1.5 h-11 w-full border border-black/20 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-brand-ink"
                >
                  Telefone / WhatsApp
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(11) 90000-0000"
                  className="mt-1.5 h-11 w-full border border-black/20 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 pt-8">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] uppercase text-brand-ink">
              2. Endereço de entrega
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-cep"
                  className="block text-xs font-medium text-brand-ink"
                >
                  CEP
                </label>
                <input
                  id="checkout-cep"
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="00000-000"
                  className="mt-1.5 h-11 w-full border border-black/20 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs font-medium text-brand-ink"
                >
                  Cidade / UF *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  value={cityState}
                  onChange={(e) => setCityState(e.target.value)}
                  placeholder="São Paulo / SP"
                  className="mt-1.5 h-11 w-full border border-black/20 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-brand-ink"
                >
                  Logradouro, número e complemento *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rua, número, apto"
                  className="mt-1.5 h-11 w-full border border-black/20 bg-brand-bg px-3.5 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 pt-8">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] uppercase text-brand-ink">
              3. Modalidade de entrega
            </h2>
            <div className="mt-4 space-y-3">
              <label className="flex cursor-pointer items-center justify-between border border-black/15 p-4 hover:border-brand-ink">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === 'standard'}
                    onChange={() => setDeliveryMethod('standard')}
                    className="h-4 w-4 accent-[#171717]"
                  />
                  <div>
                    <p className="text-sm font-medium text-brand-ink">
                      Entrega Padrão Nacional
                    </p>
                    <p className="text-xs text-brand-muted">
                      Estimativa de 4 a 7 dias úteis
                    </p>
                  </div>
                </div>
                <span className="tabular-nums text-sm font-medium text-brand-ink">
                  {shippingSummary.standardCost === 0
                    ? 'Grátis'
                    : formatBRL(shippingSummary.standardCost)}
                </span>
              </label>

              <label className="flex cursor-pointer items-center justify-between border border-black/15 p-4 hover:border-brand-ink">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === 'express'}
                    onChange={() => setDeliveryMethod('express')}
                    className="h-4 w-4 accent-[#171717]"
                  />
                  <div>
                    <p className="text-sm font-medium text-brand-ink">
                      Entrega Expressa
                    </p>
                    <p className="text-xs text-brand-muted">
                      Estimativa de 1 a 3 dias úteis
                    </p>
                  </div>
                </div>
                <span className="tabular-nums text-sm font-medium text-brand-ink">
                  {formatBRL(STORE_CONFIG.shipping.expressPrice)}
                </span>
              </label>

              <label className="flex cursor-pointer items-center justify-between border border-black/15 p-4 hover:border-brand-ink">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => setDeliveryMethod('pickup')}
                    className="h-4 w-4 accent-[#171717]"
                  />
                  <div>
                    <p className="text-sm font-medium text-brand-ink">
                      Retirada no Showroom
                    </p>
                    <p className="text-xs text-brand-muted">
                      {STORE_CONFIG.contact.location}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums text-sm font-medium text-brand-ink">
                  Grátis
                </span>
              </label>
            </div>
          </div>

          <div className="border-t border-black/10 pt-8">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] uppercase text-brand-ink">
              4. Integração de pagamento (etapa futura)
            </h2>
            <div className="mt-4 flex items-center gap-3 border border-dashed border-black/25 bg-brand-surface p-5 text-xs leading-relaxed text-brand-muted">
              <Lock className="h-4 w-4 shrink-0 text-brand-ink" strokeWidth={1.6} />
              <p>{STORE_CONFIG.checkout.paymentPlaceholder}</p>
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs text-red-700">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="flex h-13 w-full items-center justify-center bg-brand-ink px-6 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-black"
          >
            PRÉ-VISUALIZAR RESUMO DO CHECKOUT
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="border border-black/10 bg-brand-surface p-6 sm:p-8">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] uppercase text-brand-ink">
              Itens na sacola
            </h2>

            <ul className="mt-5 divide-y divide-black/10">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex items-center gap-4 py-4 first:pt-0"
                >
                  <div className="h-20 w-16 shrink-0 overflow-hidden bg-brand-bg">
                    <SafeImage
                      src={item.image.src}
                      alt={item.image.alt}
                      objectPosition={item.image.objectPosition}
                      transformOrigin={item.image.transformOrigin}
                      scaleClass={item.image.scaleClass}
                    />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-brand-ink">{item.name}</p>
                    <p className="mt-0.5 text-xs text-brand-muted">
                      Tamanho: {item.size} · Qtd: {item.quantity}
                    </p>
                  </div>
                  <p className="tabular-nums text-sm font-medium text-brand-ink">
                    {formatBRL(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2.5 border-t border-black/10 pt-5 text-sm">
              <div className="flex justify-between text-brand-muted">
                <span>Subtotal</span>
                <span className="tabular-nums text-brand-ink">
                  {formatBRL(shippingSummary.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Entrega</span>
                <span className="tabular-nums text-brand-ink">
                  {shippingSummary.shippingCost === 0
                    ? 'Grátis'
                    : formatBRL(shippingSummary.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold text-brand-ink">
                <span>Total estimado</span>
                <span className="tabular-nums">
                  {formatBRL(shippingSummary.total)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
