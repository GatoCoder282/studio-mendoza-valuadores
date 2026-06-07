import { Check } from 'lucide-react';
import { Section } from '@ui/components/primitives/Section';
import { SectionHeading } from '@ui/components/primitives/SectionHeading';
import { SERVICES } from '@ui/content/site';

export function Services() {
  return (
    <Section id="servicios" aria-labelledby="servicios-title">
      <SectionHeading
        id="servicios-title"
        eyebrow="Qué hacemos"
        title="Servicios con respaldo profesional"
        description="Todo lo que necesitas para conocer y sustentar el valor de tu propiedad comercial, en un solo lugar."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <article
              key={service.title}
              className="group relative flex flex-col rounded-2xl border border-border-ui bg-surface p-7 shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[var(--shadow-lift)]"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-700 text-brand-300 transition-colors group-hover:bg-navy-800">
                <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
              </span>

              <h3 className="mt-6 text-xl font-bold text-fg">{service.title}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-fg-muted">
                {service.description}
              </p>

              <ul className="mt-6 flex flex-col gap-2.5 border-t border-border-ui pt-5">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-fg">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
