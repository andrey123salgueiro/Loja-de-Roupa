import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCheckoutDraftPayload,
  calculateShippingSummary,
} from '../checkout.ts';
import type { CartItem } from '../../types/store.ts';

const RULES = {
  freeShippingThreshold: 590,
  standardPrice: 24.9,
  expressPrice: 44.9,
};

describe('checkout service', () => {
  it('applies free standard shipping at or above threshold and charges express', () => {
    const below = calculateShippingSummary(400, 1, 'standard', RULES);
    assert.equal(below.shippingCost, 24.9);
    assert.equal(below.remainingForFreeShipping, 190);
    assert.equal(below.total, 424.9);

    const above = calculateShippingSummary(600, 2, 'standard', RULES);
    assert.equal(above.shippingCost, 0);
    assert.equal(above.total, 600);

    const express = calculateShippingSummary(600, 2, 'express', RULES);
    assert.equal(express.shippingCost, 44.9);
    assert.equal(express.total, 644.9);
  });

  it('builds structured demo-preview checkout draft payload', () => {
    const cart: CartItem[] = [
      {
        productId: 'nor-01',
        slug: 'camiseta-essential',
        name: 'Camiseta Essential',
        categoryLabel: 'Masculino',
        price: 200,
        image: { src: '/a.jpg', alt: 'Camiseta' },
        size: 'M',
        availableSizes: ['P', 'M', 'G'],
        quantity: 2,
      },
    ];

    const draft = buildCheckoutDraftPayload({
      cart,
      customer: {
        name: 'Lucas Silva',
        email: 'lucas@exemplo.com',
        address: 'Rua A, 10',
        cityState: 'São Paulo / SP',
      },
      deliveryMethod: 'pickup',
      showroomLocation: 'Showroom Teste',
      rules: RULES,
    });

    assert.equal(draft.mode, 'demo-preview');
    assert.equal(draft.summary.itemsCount, 2);
    assert.equal(draft.summary.subtotal, 400);
    assert.equal(draft.summary.shippingCost, 0);
    assert.equal(draft.summary.estimatedTotal, 400);
  });
});
