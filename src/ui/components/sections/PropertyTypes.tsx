import { ArrowRight } from 'lucide-react';
import { Section } from '@ui/components/primitives/Section';
import { SectionHeading } from '@ui/components/primitives/SectionHeading';
import { PROPERTY_HIGHLIGHTS } from '@ui/content/site';

export function PropertyTypes() {
  return (
    <Section id="propiedades" aria-labelledby="propiedades-title" className="pt-0 sm:pt-0">
      <div className="rounded-3xl border border-border-ui bg-surface-2/60 p-8 sm:p-12">
        <SectionHeading
          id="propiedades-title"
          align="left"
          eyebrow="Tipos de propiedad"
          title="Avaluamos el espacio que impulsa tu negocio"
          description="Locales, oficinas, bodegas, terrenos y más. Si tu propiedad genera valor comercial, podemos tasarla."
          className="max-w-3xl"
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="flex items-center gap-4 rounded-2xl border border-border-ui bg-surface p-5 transition-colors hover:border-brand-300"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/12 text-accent">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-fg">{item.label}</span>
                  <span className="block text-sm text-fg-muted">{item.description}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <a
          href="#cotizador"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
        >
          Estima el costo de tu avalúo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
