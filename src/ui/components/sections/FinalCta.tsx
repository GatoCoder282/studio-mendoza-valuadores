import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@ui/components/primitives/Button';
import { WhatsAppIcon } from '@ui/components/brand/WhatsAppIcon';
import { useMessaging } from '@ui/hooks/useMessaging';
import { useScrollReveal } from '@ui/hooks/useScrollReveal';
import { BUSINESS } from '@infrastructure/config/businessConfig';

export function FinalCta() {
  const { contact } = useMessaging();
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={revealRef} id="contacto" className="reveal scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border-ui bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 px-7 py-14 text-center shadow-[var(--shadow-lift)] sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-200">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Hablemos hoy
            </span>

            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-on-navy sm:text-4xl">
              Toma tu próxima decisión con un avalúo en el que puedes confiar
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-on-navy-muted">
              Escríbele directamente a{' '}
              <span className="font-semibold text-on-navy">{BUSINESS.contactName}</span> y
              recibe tu cotización sin compromiso. {BUSINESS.tagline}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                type="button"
                variant="whatsapp"
                size="lg"
                onClick={() => contact('general')}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Escribir por WhatsApp
              </Button>
              <a
                href={`tel:+${BUSINESS.whatsappNumber}`}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-on-navy transition-colors hover:text-brand-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.localPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
