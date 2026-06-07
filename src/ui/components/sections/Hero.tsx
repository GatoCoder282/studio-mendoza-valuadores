import { ShieldCheck, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@ui/components/primitives/Button';
import { WhatsAppIcon } from '@ui/components/brand/WhatsAppIcon';
import { BuildingArt } from '@ui/components/brand/BuildingArt';
import { useMessaging } from '@ui/hooks/useMessaging';
import { BUSINESS } from '@infrastructure/config/businessConfig';
import { STATS } from '@ui/content/site';

export function Hero() {
  const { contact } = useMessaging();

  return (
    <section id="inicio" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        {/* Copy */}
        <div className="max-w-xl">
          <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-border-ui bg-surface-2/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
            <Sparkles className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
            Avalúos comerciales en Bolivia
          </span>

          <h1
            className="animate-rise mt-5 text-balance text-4xl font-extrabold leading-[1.08] text-fg sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: '60ms' }}
          >
            Confianza, precisión y{' '}
            <span className="bg-gradient-to-r from-brand-500 to-accent bg-clip-text text-transparent">
              respaldo
            </span>{' '}
            para tus decisiones.
          </h1>

          <p
            className="animate-rise mt-5 text-pretty text-lg leading-relaxed text-fg-muted"
            style={{ animationDelay: '120ms' }}
          >
            Avaluamos locales, oficinas, bodegas y terrenos con informes técnicos de
            validez profesional. Conoce el valor real de tu propiedad y decide con
            seguridad.
          </p>

          <div
            className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '180ms' }}
          >
            <Button
              type="button"
              variant="whatsapp"
              size="lg"
              onClick={() => contact('avaluo')}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Solicitar mi avalúo
            </Button>
            <Button as="a" href="#cotizador" variant="outline" size="lg">
              Calcular cotización
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <p
            className="animate-rise mt-5 text-sm text-fg-subtle"
            style={{ animationDelay: '220ms' }}
          >
            Atención directa con{' '}
            <span className="font-semibold text-fg">{BUSINESS.contactName}</span> ·{' '}
            {BUSINESS.contactRole}
          </p>
        </div>

        {/* Visual */}
        <div className="relative animate-rise" style={{ animationDelay: '160ms' }}>
          <div className="relative overflow-hidden rounded-[28px] border border-border-ui bg-gradient-to-br from-navy-700 to-navy-900 p-5 shadow-[var(--shadow-lift)]">
            <BuildingArt className="h-auto w-full" />

            {/* Floating trust chips */}
            <div className="animate-float absolute left-4 top-6 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-wa" aria-hidden="true" />
              Valores justos
            </div>
            <div
              className="animate-float absolute bottom-6 right-4 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md"
              style={{ animationDelay: '1.5s' }}
            >
              <Clock className="h-4 w-4 text-brand-300" aria-hidden="true" />
              Entrega oportuna
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="mx-auto mt-14 w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border-ui bg-border-ui sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-surface px-5 py-6 text-center sm:text-left">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-2xl font-extrabold text-fg sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs leading-snug text-fg-muted sm:text-sm">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
