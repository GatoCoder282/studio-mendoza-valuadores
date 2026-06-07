/**
 * Infrastructure — WhatsApp adapter implementing the MessagingPort.
 *
 * Concrete channel detail lives here only: it knows the wa.me URL shape and
 * how to open a new tab safely. The application layer stays channel-agnostic.
 */

import type { MessagingPort } from '@application/ports/MessagingPort';

export class WhatsAppAdapter implements MessagingPort {
  private readonly phoneNumber: string;

  constructor(phoneNumber: string) {
    this.phoneNumber = phoneNumber;
  }

  buildConversationUrl(message: string): string {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${this.phoneNumber}?text=${encoded}`;
  }

  openConversation(message: string): void {
    const url = this.buildConversationUrl(message);
    if (typeof window === 'undefined') return;
    // `noopener,noreferrer` prevents the opened tab from accessing window.opener.
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
