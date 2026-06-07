/**
 * Domain — Property types eligible for a commercial appraisal.
 *
 * Pure domain model: no framework, no React, no I/O. Each property type
 * carries the referential pricing parameters used by the QuoteCalculator.
 * Values are illustrative honorarios (service fees), not property values.
 */

export type PropertyTypeId =
  | 'local'
  | 'oficina'
  | 'bodega'
  | 'terreno'
  | 'edificio';

export interface PropertyType {
  readonly id: PropertyTypeId;
  /** Human label shown in the UI. */
  readonly label: string;
  /** Short helper line describing what it covers. */
  readonly description: string;
  /** Base honorario in BOB before the per-m² component. */
  readonly baseFee: number;
  /** Honorario added per square metre (tapered by size tiers). */
  readonly ratePerSquareMetre: number;
  /** Floor: a quote will never be estimated below this honorario. */
  readonly minimumFee: number;
  /** Sensible default size (m²) to seed the calculator. */
  readonly defaultSize: number;
  /** Largest size the slider should allow for this type (m²). */
  readonly maxSize: number;
}

export const PROPERTY_TYPES: readonly PropertyType[] = [
  {
    id: 'local',
    label: 'Local comercial',
    description: 'Tiendas, locales en planta baja y espacios a la calle.',
    baseFee: 750,
    ratePerSquareMetre: 6,
    minimumFee: 850,
    defaultSize: 80,
    maxSize: 1500,
  },
  {
    id: 'oficina',
    label: 'Oficina',
    description: 'Oficinas administrativas y consultorios profesionales.',
    baseFee: 750,
    ratePerSquareMetre: 5,
    minimumFee: 850,
    defaultSize: 120,
    maxSize: 2000,
  },
  {
    id: 'bodega',
    label: 'Bodega / Galpón',
    description: 'Depósitos, galpones industriales y centros logísticos.',
    baseFee: 850,
    ratePerSquareMetre: 3,
    minimumFee: 950,
    defaultSize: 300,
    maxSize: 6000,
  },
  {
    id: 'terreno',
    label: 'Terreno',
    description: 'Lotes urbanos, comerciales y predios sin construir.',
    baseFee: 650,
    ratePerSquareMetre: 2,
    minimumFee: 750,
    defaultSize: 250,
    maxSize: 10000,
  },
  {
    id: 'edificio',
    label: 'Edificio / Uso mixto',
    description: 'Edificios completos, propiedades de renta y uso mixto.',
    baseFee: 1300,
    ratePerSquareMetre: 5,
    minimumFee: 1600,
    defaultSize: 600,
    maxSize: 12000,
  },
] as const;

export function findPropertyType(id: PropertyTypeId): PropertyType {
  const match = PROPERTY_TYPES.find((type) => type.id === id);
  if (!match) {
    throw new Error(`Tipo de propiedad desconocido: ${id}`);
  }
  return match;
}
