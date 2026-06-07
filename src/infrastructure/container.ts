/**
 * Infrastructure — composition root.
 *
 * The single place where concrete adapters are wired to the ports they
 * implement. UI/application code imports the abstractions from here, never the
 * adapters directly, so dependencies always point inward (hexagonal rule).
 */

import type { MessagingPort } from '@application/ports/MessagingPort';
import { WhatsAppAdapter } from '@infrastructure/messaging/WhatsAppAdapter';
import { BUSINESS } from '@infrastructure/config/businessConfig';

export const messaging: MessagingPort = new WhatsAppAdapter(BUSINESS.whatsappNumber);
