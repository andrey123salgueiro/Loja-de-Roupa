import type { CartItem } from '../types/store';

export type DeliveryMethod = 'standard' | 'express' | 'pickup';

export interface ShippingRules {
  freeShippingThreshold: number;
  standardPrice: number;
  expressPrice: number;
}

export interface ShippingSummary {
  subtotal: number;
  shippingCost: number;
  total: number;
  remainingForFreeShipping: number;
  freeShippingProgress: number;
  standardCost: number;
}

export interface CheckoutCustomerInput {
  name: string;
  email: string;
  phone?: string;
  zipCode?: string;
  address: string;
  cityState: string;
}

export interface CheckoutDraftPayload {
  mode: 'demo-preview';
  currency: 'BRL';
  customer: CheckoutCustomerInput;
  deliveryMethod: DeliveryMethod;
  deliveryLabel: string;
  items: {
    productId: string;
    name: string;
    size: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[];
  summary: {
    itemsCount: number;
    subtotal: number;
    shippingCost: number;
    estimatedTotal: number;
  };
}

/**
 * Contrato preparado para futura integração com provedor de pagamentos
 * (ex.: Stripe, Pagar.me, Mercado Pago) via endpoint backend (/api/checkout).
 */
export interface PaymentGatewayAdapter {
  providerName: string;
  createCheckoutSession: (
    payload: CheckoutDraftPayload
  ) => Promise<{ redirectUrl: string }>;
}

export function calculateShippingSummary(
  subtotal: number,
  itemsCount: number,
  deliveryMethod: DeliveryMethod,
  rules: ShippingRules
): ShippingSummary {
  const safeSubtotal = Number.isFinite(subtotal) && subtotal > 0 ? subtotal : 0;
  const remainingForFreeShipping = Math.max(
    0,
    rules.freeShippingThreshold - safeSubtotal
  );
  const freeShippingProgress =
    rules.freeShippingThreshold > 0
      ? Math.min(100, (safeSubtotal / rules.freeShippingThreshold) * 100)
      : 100;

  const standardCost =
    itemsCount === 0
      ? 0
      : remainingForFreeShipping === 0
        ? 0
        : rules.standardPrice;

  let shippingCost = 0;
  if (itemsCount > 0) {
    if (deliveryMethod === 'standard') {
      shippingCost = standardCost;
    } else if (deliveryMethod === 'express') {
      shippingCost = rules.expressPrice;
    } else {
      shippingCost = 0;
    }
  }

  return {
    subtotal: safeSubtotal,
    shippingCost,
    total: safeSubtotal + shippingCost,
    remainingForFreeShipping,
    freeShippingProgress,
    standardCost,
  };
}

export function getDeliveryMethodLabel(
  method: DeliveryMethod,
  showroomLocation: string
): string {
  if (method === 'pickup') {
    return `Retirada no Showroom (${showroomLocation})`;
  }
  if (method === 'express') {
    return 'Entrega Expressa (estimativa demonstrativa)';
  }
  return 'Entrega Padrão Nacional';
}

export function buildCheckoutDraftPayload(params: {
  cart: CartItem[];
  customer: CheckoutCustomerInput;
  deliveryMethod: DeliveryMethod;
  showroomLocation: string;
  rules: ShippingRules;
}): CheckoutDraftPayload {
  const { cart, customer, deliveryMethod, showroomLocation, rules } = params;

  const items = cart.map((item) => ({
    productId: item.productId,
    name: item.name,
    size: item.size,
    quantity: item.quantity,
    unitPrice: item.price,
    lineTotal: item.price * item.quantity,
  }));

  const itemsCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.lineTotal, 0);
  const shipping = calculateShippingSummary(
    subtotal,
    itemsCount,
    deliveryMethod,
    rules
  );

  return {
    mode: 'demo-preview',
    currency: 'BRL',
    customer,
    deliveryMethod,
    deliveryLabel: getDeliveryMethodLabel(deliveryMethod, showroomLocation),
    items,
    summary: {
      itemsCount,
      subtotal: shipping.subtotal,
      shippingCost: shipping.shippingCost,
      estimatedTotal: shipping.total,
    },
  };
}
