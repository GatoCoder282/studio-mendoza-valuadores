import { Section } from '@ui/components/primitives/Section';
import { SectionHeading } from '@ui/components/primitives/SectionHeading';
import { PROCESS_STEPS } from '@ui/content/site';

export function Process() {
  return (
    <Section id="proceso" aria-labelledby="proceso-title">
      <SectionHeading
        id="proceso-title"
        eyebrow="Cómo trabajamos"
        title="Tu avalúo en 3 pasos simples"
        description="Un proceso claro y sin vueltas, pensado para que avances rápido y con total confianza."
      />

      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {PROCESS_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === PROCESS_STEPS.length - 1;
          return (
            <li key={step.step} className="relative flex flex-col">
              {/* Connector line (desktop) */}
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[3.25rem] top-7 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-brand-400/60 to-transparent md:block"
                />
              ) : null}

              <div className="flex items-center gap-4">
                <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-700 text-brand-300">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="font-display text-4xl font-extrabold text-brand-200/70 tabular-nums">
                  {step.step}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-fg">{step.title}</h3>
              <p className="mt-2.5 text-pretty leading-relaxed text-fg-muted">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
