/**
 * Application use case — generic contact (no calculator involved).
 *
 * Used by the primary CTAs in the hero, navbar and footer where the visitor
 * simply wants to talk to the studio with a sensible pre-filled intent.
 */

import type { MessagingPort } from '@application/ports/MessagingPort';

export type ContactIntent =
  | 'general'
  | 'avaluo'
  | 'informe'
  | 'asesor';

const INTENT_MESSAGES: Record<ContactIntent, string> = {
  general:
    'Hola, buen día. Vengo del sitio web de Studio Mendoza Valuadores y me gustaría recibir más información. ¡Gracias!',
  avaluo:
    'Hola, buen día. Estoy interesado(a) en un *avalúo comercial* (local, oficina, bodega o terreno). ¿Me ayudan con la cotización?',
  informe:
    'Hola, buen día. Necesito un *informe de avalúo profesional* con respaldo y validez técnica. ¿Podemos coordinar?',
  asesor:
    'Hola, buen día. Soy asesor(a) inmobiliario(a) y me interesan los *precios especiales* para asesores. ¿Me cuentan los detalles?',
};

export function contactStudio(messaging: MessagingPort, intent: ContactIntent = 'general'): void {
  messaging.openConversation(INTENT_MESSAGES[intent]);
}

export function buildContactLink(messaging: MessagingPort, intent: ContactIntent = 'general'): string {
  return messaging.buildConversationUrl(INTENT_MESSAGES[intent]);
}
