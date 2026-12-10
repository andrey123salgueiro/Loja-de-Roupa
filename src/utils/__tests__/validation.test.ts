import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  isSafeExternalUrl,
  isValidCep,
  isValidEmail,
  isValidPhone,
} from '../validation.ts';
import { formatBRL, sanitizeSingleLine } from '../format.ts';

describe('validation and format utilities', () => {
  it('validates email, CEP, and phone formats', () => {
    assert.equal(isValidEmail('cliente@norstudio.com'), true);
    assert.equal(isValidEmail('invalido@'), false);

    assert.equal(isValidCep('01310-100'), true);
    assert.equal(isValidCep('01310100'), true);
    assert.equal(isValidCep('123'), false);

    assert.equal(isValidPhone('(11) 99999-9999'), true);
    assert.equal(isValidPhone('abc'), false);
  });

  it('blocks unsafe URL schemes and allows safe ones', () => {
    assert.equal(isSafeExternalUrl('https://instagram.com'), true);
    assert.equal(isSafeExternalUrl('mailto:contato@exemplo.com'), true);
    assert.equal(isSafeExternalUrl('/contato'), true);
    assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
    assert.equal(isSafeExternalUrl('data:text/html,<script>'), false);
  });

  it('sanitizes control whitespace and formats BRL currency', () => {
    assert.equal(sanitizeSingleLine('  Ana\nSilva\t '), 'Ana Silva');
    assert.match(formatBRL(189.9), /189,90/);
  });
});
