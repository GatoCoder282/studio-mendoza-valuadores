/**
 * Application use case — compose the human-readable quote message.
 *
 * Pure orchestration: turns a domain QuoteEstimate into a friendly Spanish
 * message ready to be handed to any MessagingPort. No channel specifics here.
 */

import { findPropertyType } from '@domain/valuation/PropertyType';
import type { QuoteEstimate } from '@domain/valuation/QuoteEstimate';
import { formatBobRange } from '@domain/shared/money';

export interface ComposeQuoteOptions {
  /** Optional name the visitor typed, included as a courtesy. */
  readonly clientName?: string;
}

const NUMBER_FORMAT = new Intl.NumberFormat('es-BO');

export function composeQuoteMessage(
  estimate: QuoteEstimate,
  options: ComposeQuoteOptions = {},
): string {
  const type = findPropertyType(estimate.input.propertyTypeId);
  const size = NUMBER_FORMAT.format(estimate.input.sizeInSquareMetres);
  const range = formatBobRange(estimate.minFee, estimate.maxFee);

  const greeting = options.clientName?.trim()
    ? `Hola, soy ${options.clientName.trim()}.`
    : 'Hola, buen día.';

  const lines = [
    greeting,
    'Me gustaría solicitar una *cotización de avalúo comercial* con los siguientes datos:',
    '',
    `• Tipo de propiedad: ${type.label}`,
    `• Tamaño aproximado: ${size} m²`,
    `• Estimación referencial en el sitio: ${range}`,
  ];

  if (estimate.input.isRealEstateAdvisor) {
    lines.push('• Soy asesor(a) inmobiliario(a) — me interesan los precios especiales.');
  }

  lines.push('', '¿Podrían confirmarme el honorario y los tiempos de entrega? ¡Gracias!');

  return lines.join('\n');
}
