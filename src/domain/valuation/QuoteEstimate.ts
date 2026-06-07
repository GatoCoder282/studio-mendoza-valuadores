/**
 * Domain — Value object describing a referential appraisal-fee estimate.
 *
 * Immutable snapshot of a calculation result. Carries the inputs that
 * produced it so downstream layers (messaging) can describe the request
 * without recomputing anything.
 */

import type { PropertyTypeId } from './PropertyType';

export interface QuoteInput {
  readonly propertyTypeId: PropertyTypeId;
  /** Estimated size in square metres. */
  readonly sizeInSquareMetres: number;
  /** Whether the real-estate-advisor special pricing applies. */
  readonly isRealEstateAdvisor: boolean;
}

export interface QuoteEstimate {
  readonly input: QuoteInput;
  /** Lower bound of the referential honorario range (BOB). */
  readonly minFee: number;
  /** Upper bound of the referential honorario range (BOB). */
  readonly maxFee: number;
  /** Discount fraction applied for advisors (0 when not applicable). */
  readonly appliedDiscount: number;
  readonly currency: 'BOB';
}
