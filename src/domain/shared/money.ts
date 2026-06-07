/**
 * Domain — shared kernel: locale-aware money formatting (Bolivia, BOB).
 *
 * Pure helpers reused by both the messaging use case and the UI so that a
 * figure is rendered identically everywhere (no drift between the on-screen
 * estimate and the WhatsApp message).
 */

const boliviano = new Intl.NumberFormat('es-BO', {
  style: 'currency',
  currency: 'BOB',
  maximumFractionDigits: 0,
});

/** "Bs 1.250" */
export function formatBob(amount: number): string {
  return boliviano.format(amount);
}

/** "Bs 1.250 – Bs 1.530" */
export function formatBobRange(min: number, max: number): string {
  return `${formatBob(min)} – ${formatBob(max)}`;
}
