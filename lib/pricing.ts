export const TRIAL_DAYS = 7;

export const LOWEST_MONTHLY_CENTS = 8495;

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatBRL(cents: number): string {
  return brl.format(cents / 100).replace(/\s/g, ' ');
}
