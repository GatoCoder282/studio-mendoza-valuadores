/**
 * Domain service — referential appraisal-fee calculator.
 *
 * Pure function. Given the property type, an estimated size and whether the
 * client is a real-estate advisor, it returns a referential honorario range.
 *
 * The per-m² component is tapered across size tiers so that very large
 * properties don't scale linearly (mirrors how appraisal honorarios behave
 * in practice). The output is intentionally a *range*, communicating that
 * the final figure is confirmed by a valuer — never a hard price.
 */

import { findPropertyType, type PropertyType } from './PropertyType';
import type { QuoteEstimate, QuoteInput } from './QuoteEstimate';

/** Special pricing for real-estate advisors (the flyer's headline offer). */
export const ADVISOR_DISCOUNT = 0.15;

/** Width of the referential range around the central estimate. */
const RANGE_SPREAD = 0.1;

interface SizeTier {
  readonly upTo: number;
  readonly rateFactor: number;
}

/**
 * Marginal rate factors. Square metres beyond each threshold are billed at a
 * progressively smaller fraction of the base per-m² rate.
 */
const SIZE_TIERS: readonly SizeTier[] = [
  { upTo: 150, rateFactor: 1 },
  { upTo: 500, rateFactor: 0.6 },
  { upTo: 2000, rateFactor: 0.35 },
  { upTo: Number.POSITIVE_INFINITY, rateFactor: 0.2 },
];

function taperedSizeComponent(type: PropertyType, size: number): number {
  const clampedSize = Math.max(0, size);
  let remaining = clampedSize;
  let previousThreshold = 0;
  let component = 0;

  for (const tier of SIZE_TIERS) {
    if (remaining <= 0) break;
    const tierWidth = tier.upTo - previousThreshold;
    const squareMetresInTier = Math.min(remaining, tierWidth);
    component += squareMetresInTier * type.ratePerSquareMetre * tier.rateFactor;
    remaining -= squareMetresInTier;
    previousThreshold = tier.upTo;
  }

  return component;
}

/** Round to a tidy figure so quotes don't read like "Bs 1.247". */
function roundToNearest(value: number, step = 50): number {
  return Math.round(value / step) * step;
}

export function calculateQuote(input: QuoteInput): QuoteEstimate {
  const type = findPropertyType(input.propertyTypeId);

  const rawCentral = type.baseFee + taperedSizeComponent(type, input.sizeInSquareMetres);
  const flooredCentral = Math.max(type.minimumFee, rawCentral);

  const discount = input.isRealEstateAdvisor ? ADVISOR_DISCOUNT : 0;
  const discountedCentral = flooredCentral * (1 - discount);

  const minFee = roundToNearest(discountedCentral * (1 - RANGE_SPREAD));
  const maxFee = roundToNearest(discountedCentral * (1 + RANGE_SPREAD));

  return {
    input,
    minFee,
    maxFee,
    appliedDiscount: discount,
    currency: 'BOB',
  };
}
