import { Section } from '@ui/components/primitives/Section';
import { SectionHeading } from '@ui/components/primitives/SectionHeading';
import { TRUST_VALUES } from '@ui/content/site';

export function TrustValues() {
  return (
    <Section aria-labelledby="valores-title">
      <SectionHeading
        id="valores-title"
        eyebrow="Por qué elegirnos"
        title="Tu mejor respaldo, en cada avalúo"
        description="No solo entregamos un número: entregamos seguridad para tu próxima decisión."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TRUST_VALUES.map((value) => {
          const Icon = value.icon;
          return (
            <div
              key={value.title}
              className="relative flex flex-col items-center rounded-2xl border border-border-ui bg-surface p-8 text-center shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-500/12 text-accent ring-8 ring-brand-500/5">
                <Icon className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-lg font-bold text-fg">{value.title}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-fg-muted">
                {value.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
