// One tour package. This same shape will later become a database table
// and the card the AI trip finder shows as results.

export type RouteStop = {
  place: string;
  days: number;
};

export type TripPackage = {
  id: string;
  slug: string;
  title: string;
  image: { src: string; alt: string };
  days: number;
  nights: number;
  /** Stops in travel order. */
  route: RouteStop[];

  // MONEY RULE: always whole numbers in PAISE (₹1 = 100 paise). Never decimals.
  // Format to "₹48,413" only when showing it (lib/format.ts).
  /** What one adult pays now. */
  pricePaise: number;
  /** Only fill this if the package was REALLY sold at this higher price before. */
  originalPricePaise?: number;

  /** Only REAL reviews. Leave empty rather than invent numbers. */
  rating?: { value: number; count: number };
  /** Only for an offer that is really running, e.g. "Festive sale". */
  badge?: string;
  flightsIncluded?: boolean;
};
