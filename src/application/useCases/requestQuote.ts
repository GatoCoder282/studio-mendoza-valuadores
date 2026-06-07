/**
 * Application use case — request a quote through a messaging channel.
 *
 * Depends only on the MessagingPort abstraction. The composition root injects
 * the concrete adapter, so this use case never knows it is "WhatsApp".
 */

import type { QuoteEstimate } from '@domain/valuation/QuoteEstimate';
import type { MessagingPort } from '@application/ports/MessagingPort';
import { composeQuoteMessage, type ComposeQuoteOptions } from './composeQuoteMessage';

export function requestQuote(
  messaging: MessagingPort,
  estimate: QuoteEstimate,
  options: ComposeQuoteOptions = {},
): void {
  const message = composeQuoteMessage(estimate, options);
  messaging.openConversation(message);
}

/** Pre-built link variant, useful for anchor `href`s and right-click "copy link". */
export function buildQuoteLink(
  messaging: MessagingPort,
  estimate: QuoteEstimate,
  options: ComposeQuoteOptions = {},
): string {
  return messaging.buildConversationUrl(composeQuoteMessage(estimate, options));
}
