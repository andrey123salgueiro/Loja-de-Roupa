export function formatBRL(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  return safeValue.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function sanitizeSingleLine(value: string, maxLength = 120): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength);
}
