import { useId, useMemo, useState } from 'react';
import {
  Store,
  Briefcase,
  Warehouse,
  TreePine,
  Building2,
  Info,
  Tag,
  type LucideIcon,
} from 'lucide-react';
import { Section } from '@ui/components/primitives/Section';
import { SectionHeading } from '@ui/components/primitives/SectionHeading';
import { Button } from '@ui/components/primitives/Button';
import { WhatsAppIcon } from '@ui/components/brand/WhatsAppIcon';
import { useMessaging } from '@ui/hooks/useMessaging';
import {
  PROPERTY_TYPES,
  findPropertyType,
  type PropertyTypeId,
} from '@domain/valuation/PropertyType';
import { calculateQuote, ADVISOR_DISCOUNT } from '@domain/valuation/QuoteCalculator';
import { formatBob, formatBobRange } from '@domain/shared/money';

const TYPE_ICONS: Record<PropertyTypeId, LucideIcon> = {
  local: Store,
  oficina: Briefcase,
  bodega: Warehouse,
  terreno: TreePine,
  edificio: Building2,
};

const sizeFormatter = new Intl.NumberFormat('es-BO');

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function QuoteCalculator() {
  const { quote } = useMessaging();
  const ids = {
    size: useId(),
    advisor: useId(),
    name: useId(),
    result: useId(),
  };

  const [typeId, setTypeId] = useState<PropertyTypeId>('oficina');
  const [size, setSize] = useState<number>(() => findPropertyType('oficina').defaultSize);
  const [isAdvisor, setIsAdvisor] = useState(false);
  const [clientName, setClientName] = useState('');

  const selectedType = findPropertyType(typeId);
  const minSize = 10;
  const maxSize = selectedType.maxSize;
  const sliderStep = maxSize > 2000 ? 50 : 10;

  function handleTypeChange(nextId: PropertyTypeId) {
    const next = findPropertyType(nextId);
    setTypeId(nextId);
    // Re-seed size to the new type's sensible default, clamped to its range.
    setSize(clamp(next.defaultSize, minSize, next.maxSize));
  }

  function handleSizeChange(raw: number) {
    if (Number.isNaN(raw)) return;
    setSize(clamp(Math.round(raw), minSize, maxSize));
  }

  const estimate = useMemo(
    () =>
      calculateQuote({
        propertyTypeId: typeId,
        sizeInSquareMetres: size,
        isRealEstateAdvisor: isAdvisor,
      }),
    [typeId, size, isAdvisor],
  );

  const listPrice = useMemo(
    () =>
      calculateQuote({
        propertyTypeId: typeId,
        sizeInSquareMetres: size,
        isRealEstateAdvisor: false,
      }),
    [typeId, size],
  );

  const savings = listPrice.maxFee - estimate.maxFee;

  return (
    <Section id="cotizador" aria-labelledby="cotizador-title">
      <SectionHeading
        id="cotizador-title"
        eyebrow="Cotizador inteligente"
        title="Estima el costo de tu avalúo en segundos"
        description="Selecciona el tipo de propiedad y su tamaño aproximado. Te mostramos un rango referencial y lo confirmamos al instante por WhatsApp."
      />

      <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl border border-border-ui bg-surface shadow-[var(--shadow-soft)]">
        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          {/* ---------------- Inputs ---------------- */}
          <div className="p-7 sm:p-9">
            {/* Property type */}
            <fieldset>
              <legend className="text-sm font-semibold text-fg">
                1. Tipo de propiedad
              </legend>
              <div
                role="radiogroup"
                aria-label="Tipo de propiedad"
                className="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-2"
              >
                {PROPERTY_TYPES.map((type) => {
                  const Icon = TYPE_ICONS[type.id];
                  const active = type.id === typeId;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => handleTypeChange(type.id)}
                      className={
                        'flex min-w-0 cursor-pointer flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] ' +
                        (active
                          ? 'border-brand-500 bg-brand-500/10 ring-1 ring-brand-500/40'
                          : 'border-border-ui bg-surface hover:border-brand-300 hover:bg-surface-2')
                      }
                    >
                      <Icon
                        className={active ? 'h-5 w-5 text-accent' : 'h-5 w-5 text-fg-subtle'}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold leading-tight text-fg">
                        {type.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs text-fg-subtle">{selectedType.description}</p>
            </fieldset>

            {/* Size */}
            <div className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <label htmlFor={ids.size} className="text-sm font-semibold text-fg">
                  2. Tamaño estimado
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id={ids.size}
                    type="number"
                    inputMode="numeric"
                    min={minSize}
                    max={maxSize}
                    value={size}
                    onChange={(event) => handleSizeChange(event.target.valueAsNumber)}
                    className="w-24 rounded-lg border border-border-ui bg-surface-2 px-3 py-1.5 text-right text-sm font-semibold tabular-nums text-fg focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ring)]"
                    aria-describedby={`${ids.size}-unit`}
                  />
                  <span id={`${ids.size}-unit`} className="text-sm font-medium text-fg-muted">
                    m²
                  </span>
                </div>
              </div>

              <input
                type="range"
                min={minSize}
                max={maxSize}
                step={sliderStep}
                value={size}
                onChange={(event) => handleSizeChange(event.target.valueAsNumber)}
                aria-label={`Tamaño estimado en metros cuadrados (de ${minSize} a ${sizeFormatter.format(maxSize)})`}
                className="range-brand mt-4"
              />
              <div className="mt-1.5 flex justify-between text-xs text-fg-subtle tabular-nums">
                <span>{minSize} m²</span>
                <span>{sizeFormatter.format(maxSize)} m²</span>
              </div>
            </div>

            {/* Advisor switch */}
            <div className="mt-8 flex items-start justify-between gap-4 rounded-2xl border border-border-ui bg-surface-2/60 p-4">
              <label htmlFor={ids.advisor} className="cursor-pointer">
                <span className="flex items-center gap-2 text-sm font-semibold text-fg">
                  <Tag className="h-4 w-4 text-accent" aria-hidden="true" />
                  Soy asesor(a) inmobiliario(a)
                </span>
                <span className="mt-1 block text-xs text-fg-muted">
                  Aplica nuestro precio especial de {Math.round(ADVISOR_DISCOUNT * 100)}%.
                </span>
              </label>

              <button
                id={ids.advisor}
                type="button"
                role="switch"
                aria-checked={isAdvisor}
                onClick={() => setIsAdvisor((value) => !value)}
                className={
                  'relative mt-0.5 inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] ' +
                  (isAdvisor ? 'bg-wa' : 'bg-border-strong')
                }
              >
                <span
                  className={
                    'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ' +
                    (isAdvisor ? 'translate-x-6' : 'translate-x-1')
                  }
                />
              </button>
            </div>

            {/* Optional name */}
            <div className="mt-5">
              <label htmlFor={ids.name} className="text-sm font-semibold text-fg">
                Tu nombre <span className="font-normal text-fg-subtle">(opcional)</span>
              </label>
              <input
                id={ids.name}
                type="text"
                value={clientName}
                autoComplete="name"
                onChange={(event) => setClientName(event.target.value)}
                placeholder="Para una atención más personalizada"
                className="mt-2 w-full rounded-xl border border-border-ui bg-surface-2 px-4 py-3 text-sm text-fg placeholder:text-fg-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ring)]"
              />
            </div>
          </div>

          {/* ---------------- Result ---------------- */}
          <div className="flex flex-col justify-center gap-8 bg-gradient-to-br from-navy-700 to-navy-900 p-7 sm:p-9">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
                Estimación referencial
              </span>

              <p
                id={ids.result}
                aria-live="polite"
                className="mt-3 font-display text-3xl font-extrabold leading-tight text-on-navy sm:text-4xl"
              >
                {formatBobRange(estimate.minFee, estimate.maxFee)}
              </p>

              <p className="mt-2 text-sm text-on-navy-muted">
                Honorario aproximado para el avalúo de tu {selectedType.label.toLowerCase()} de{' '}
                <span className="font-semibold text-on-navy">
                  {sizeFormatter.format(size)} m²
                </span>
                .
              </p>

              {isAdvisor && savings > 0 ? (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-wa/15 px-3 py-1.5 text-xs font-semibold text-wa">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  Ahorras ~{formatBob(savings)} con precio de asesor
                </div>
              ) : null}

              <div className="mt-6 flex gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-on-navy-muted">
                  Estimación referencial. El honorario final se confirma según ubicación,
                  alcance y finalidad del avalúo.
                </p>
              </div>
            </div>

            <div>
              <Button
                type="button"
                variant="whatsapp"
                size="lg"
                fullWidth
                onClick={() =>
                  quote(estimate, { clientName: clientName || undefined })
                }
              >
                <WhatsAppIcon className="h-5 w-5" />
                Solicitar cotización por WhatsApp
              </Button>
              <p className="mt-3 text-center text-xs text-on-navy-muted">
                Sin compromiso · Respuesta directa con la valuadora
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
