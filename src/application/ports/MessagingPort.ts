/**
 * Application — outbound port for contacting the studio.
 *
 * The application layer depends on this abstraction, never on a concrete
 * channel. Infrastructure provides an adapter (e.g. WhatsApp via wa.me).
 * Swapping the channel — or adding Messenger/SMS later — touches only
 * infrastructure, keeping the use cases stable.
 */

export interface MessagingPort {
  /** Build a shareable deep link that opens a pre-filled conversation. */
  buildConversationUrl(message: string): string;
  /** Open the conversation in the user's environment (new tab / app). */
  openConversation(message: string): void;
}
