/**
 * Infrastructure — business configuration (single source of truth).
 *
 * Centralising contact details means a phone-number change is a one-line edit
 * and can never drift between the navbar, hero, calculator and footer.
 */

export interface BusinessConfig {
  readonly name: string;
  readonly tagline: string;
  readonly contactName: string;
  readonly contactRole: string;
  /** Local display number, as printed on the flyer. */
  readonly localPhone: string;
  /** E.164 digits without "+" for wa.me links (Bolivia → 591). */
  readonly whatsappNumber: string;
}

export const BUSINESS: BusinessConfig = {
  name: 'Studio Mendoza Valuadores',
  tagline: 'Confianza, precisión y respaldo para tus decisiones.',
  contactName: 'Arq. Pilar Mendoza',
  contactRole: 'Valuadora certificada',
  localPhone: '70302182',
  whatsappNumber: '59170302182',
};
