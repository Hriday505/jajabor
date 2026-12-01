import type { TripPackage } from "@/types/package";

// DUMMY DATA from the reference design. Prices, ratings and "Festive sale" are NOT real.
// Before launch: show an old price, a rating or a sale badge ONLY if it is true.
// Fake discounts and fake reviews break Indian consumer rules (2023 dark-patterns guidelines).
export const groupTours: TripPackage[] = [
  {
    id: "pkg-singapore-couple",
    slug: "singapore-couple-getaway",
    title: "Ultimate Singapore Couple Getaway | City Highlights, Sentosa & Theme Parks",
    image: {
      src: "/images/singapore.jpg",
      alt: "City landmark used as placeholder artwork for Singapore",
    },
    days: 5,
    nights: 4,
    route: [{ place: "Singapore", days: 5 }],
    pricePaise: 48_413_00,
    originalPricePaise: 56_861_00,
    rating: { value: 4.8, count: 752 },
    badge: "Festive sale",
  },
  {
    id: "pkg-scandinavia",
    slug: "scandinavia-summer-group-tour",
    title: "Scandinavia Highlights Summer Group Tour | Copenhagen, Oslo, Stockholm & more",
    image: {
      src: "/images/landing_image2.webp",
      alt: "Boats on a mountain lake used as placeholder artwork for Scandinavia",
    },
    days: 9,
    nights: 8,
    route: [
      { place: "Copenhagen", days: 2 },
      { place: "Geilo", days: 1 },
      { place: "Oslo", days: 2 },
      { place: "Stockholm", days: 2 },
      { place: "Helsinki", days: 2 },
    ],
    pricePaise: 2_99_574_00,
    originalPricePaise: 3_87_348_00,
    rating: { value: 4.8, count: 310 },
    badge: "Festive sale",
  },
  {
    id: "pkg-kerala",
    slug: "kerala-green-tapestry",
    title: "Getaway to Kerala | Unveiling the Green Tapestry & Scenic Waterways",
    image: {
      src: "/images/landing_image1.webp",
      alt: "River between green mountains used as placeholder artwork for Kerala",
    },
    days: 6,
    nights: 5,
    route: [
      { place: "Munnar", days: 2 },
      { place: "Thekkady", days: 1 },
      { place: "Alleppey", days: 1 },
      { place: "Kovalam", days: 1 },
      { place: "Kochi", days: 1 },
    ],
    pricePaise: 32_047_00,
    originalPricePaise: 42_623_00,
    rating: { value: 4.7, count: 1857 },
    badge: "Festive sale",
  },
  {
    id: "pkg-dubai",
    slug: "escape-to-dubai-with-flights",
    title: "Escape to Dubai | Flights Inclusive Deal",
    image: {
      src: "/images/darjeeling2.webp",
      alt: "Landscape used as placeholder artwork for Dubai",
    },
    days: 5,
    nights: 4,
    route: [{ place: "Dubai", days: 5 }],
    pricePaise: 68_550_00,
    originalPricePaise: 1_24_761_00,
    rating: { value: 5, count: 713 },
    badge: "Festive sale",
    flightsIncluded: true,
  },
];
