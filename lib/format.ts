// Money is stored in PAISE (whole numbers). We only turn it into "₹2,99,574" for display.
// "en-IN" gives the Indian grouping (lakh/crore): 2,99,574 instead of 299,574.

// Created once and reused: making a new Intl.NumberFormat on every call is slow.
const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** 4841300 paise → "₹48,413" */
export function formatINR(paise: number): string {
  return inrFormatter.format(paise / 100);
}
