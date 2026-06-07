import { Plus } from 'lucide-react';
import { Section } from '@ui/components/primitives/Section';
import { SectionHeading } from '@ui/components/primitives/SectionHeading';
import { FAQS } from '@ui/content/site';

export function Faq() {
  return (
    <Section aria-labelledby="faq-title">
      <SectionHeading
        id="faq-title"
        eyebrow="Resolvemos tus dudas"
        title="Preguntas frecuentes"
        description="Y si te queda alguna, escríbenos por WhatsApp: te respondemos directamente."
      />

      <div className="mx-auto mt-12 max-w-3xl divide-y divide-border-ui overflow-hidden rounded-2xl border border-border-ui bg-surface">
        {FAQS.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-fg transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--ring)] [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus
                className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <div className="px-6 pb-5 text-pretty leading-relaxed text-fg-muted">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
