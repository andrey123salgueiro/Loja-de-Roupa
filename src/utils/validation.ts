const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CEP_REGEX = /^\d{5}-?\d{3}$/;
const PHONE_REGEX = /^[0-9()\s+-]{8,20}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidCep(value: string): boolean {
  if (!value.trim()) return true;
  return CEP_REGEX.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  if (!value.trim()) return true;
  return PHONE_REGEX.test(value.trim());
}

export function isSafeExternalUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}
