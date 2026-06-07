import { useCallback, useMemo } from 'react';
import { messaging } from '@infrastructure/container';
import type { QuoteEstimate } from '@domain/valuation/QuoteEstimate';
import {
  contactStudio,
  buildContactLink,
  type ContactIntent,
} from '@application/useCases/contactStudio';
import { requestQuote, buildQuoteLink } from '@application/useCases/requestQuote';
import type { ComposeQuoteOptions } from '@application/useCases/composeQuoteMessage';

/**
 * UI adapter over the application use cases. Components stay declarative and
 * never import the WhatsApp adapter directly — they go through these handlers.
 */
export function useMessaging() {
  const contact = useCallback((intent: ContactIntent = 'general') => {
    contactStudio(messaging, intent);
  }, []);

  const contactLink = useCallback(
    (intent: ContactIntent = 'general') => buildContactLink(messaging, intent),
    [],
  );

  const quote = useCallback((estimate: QuoteEstimate, options?: ComposeQuoteOptions) => {
    requestQuote(messaging, estimate, options);
  }, []);

  const quoteLink = useCallback(
    (estimate: QuoteEstimate, options?: ComposeQuoteOptions) =>
      buildQuoteLink(messaging, estimate, options),
    [],
  );

  return useMemo(
    () => ({ contact, contactLink, quote, quoteLink }),
    [contact, contactLink, quote, quoteLink],
  );
}
