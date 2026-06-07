import { BadgePercent, Check } from 'lucide-react';
import { Button } from '@ui/components/primitives/Button';
import { WhatsAppIcon } from '@ui/components/brand/WhatsAppIcon';
import { useMessaging } from '@ui/hooks/useMessaging';
import { useScrollReveal } from '@ui/hooks/useScrollReveal';
import { ADVISOR_DISCOUNT } from '@domain/valuation/QuoteCalculator';

const PERKS = [
  'Tarifas preferenciales por volumen',
  'Tiempos de respuesta prioritarios',
  'Informes listos para cerrar tu venta',
] as const;

export function AdvisorBanner() {
  const { contact } = useMessaging();
  const revealRef = useScrollReveal<HTMLElement>();
  const discountLabel = `${Math.round(ADVISOR_DISCOUNT * 100)}%`;

  return (
    <section ref={revealRef} id="asesores" className="reveal scroll-mt-24 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 p-8 shadow-[var(--shadow-lift)] sm:p-12">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-400/15 blur-3xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-200">
                <BadgePercent className="h-4 w-4" aria-hidden="true" />
                Precios especiales
              </span>

              <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-on-navy sm:text-4xl">
                Para asesores{' '}
                <span className="text-brand-300">inmobiliarios</span>
              </h2>

              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-on-navy-muted">
                ¿Trabajas en bienes raíces? Conviértete en nuestro aliado y ofrece a tus
                clientes avalúos con respaldo, a un costo preferencial. Más cierres, menos
                fricción y un socio técnico que responde a tiempo.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {PERKS.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm font-medium text-on-navy">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-wa/20 text-wa">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  type="button"
                  variant="whatsapp"
                  size="lg"
                  onClick={() => contact('asesor')}
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Quiero precios de asesor
                </Button>
              </div>
            </div>

            {/* Discount medallion */}
            <div className="hidden justify-center lg:flex">
              <div className="relative flex h-52 w-52 flex-col items-center justify-center rounded-full border border-white/15 bg-white/5 text-center backdrop-blur-sm">
                <div className="absolute inset-3 rounded-full border border-dashed border-brand-300/40" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">
                  Hasta
                </span>
                <span className="font-display text-6xl font-extrabold text-on-navy">
                  {discountLabel}
                </span>
                <span className="text-sm font-medium text-on-navy-muted">de descuento</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
