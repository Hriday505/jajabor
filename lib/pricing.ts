// Discount maths. Kept as a pure function (input → output, nothing else),
// so it is easy to unit-test and the card component stays dumb.

export type Discount = {
  amountPaise: number;
  /** Rounded to a whole number, e.g. 15 for 15%. */
  percent: number;
};

/**
 * Returns the discount, or null when there is no REAL discount
 * (no old price, or the old price is not higher than the current one).
 * We never store the discount itself: it is DERIVED from the two prices,
 * so it can never be out of sync with them.
 */
export function getDiscount(pricePaise: number, originalPricePaise?: number): Discount | null {
  assertPaise(pricePaise);
  if (originalPricePaise === undefined) return null;
  assertPaise(originalPricePaise);

  if (originalPricePaise <= pricePaise) return null;

  const amountPaise = originalPricePaise - pricePaise;
  const percent = Math.round((amountPaise / originalPricePaise) * 100);
  return { amountPaise, percent };
}

function assertPaise(value: number) {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`Price must be a whole, non-negative number of paise. Got: ${value}`);
  }
}
