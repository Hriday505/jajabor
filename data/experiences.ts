import type { Experience, ExperienceFilter } from "@/types/experience";

/** The tabs, in display order. */
export const experienceFilters: { value: ExperienceFilter; label: string }[] = [
  
  { value: "all", label: "All" },
  { value: "theme-parks", label: "Theme parks" },
  { value: "sightseeing", label: "Sightseeing" },
  { value: "nature", label: "Nature" },
  { value: "food", label: "Food" },

];

// DUMMY DATA based on the reference design (Singapore). Prices are made up.
export const experiences: Experience[] = [
  {
    id: "exp-gardens-bay",
    slug: "gardens-by-the-bay",
    title: "Gardens by the Bay",
    location: "Singapore",
    category: "nature",
    duration: "3 hours",
    fromPricePaise: 1_850_00,
    image: { src: "/images/singapore.jpg", alt: "Placeholder photo for Gardens by the Bay" },
  },
  {
    id: "exp-universal",
    slug: "universal-studios-singapore",
    title: "Universal Studios",
    location: "Sentosa, Singapore",
    category: "theme-parks",
    duration: "Full day",
    fromPricePaise: 5_499_00,
    image: { src: "/images/landing_image2.webp", alt: "Placeholder photo for Universal Studios" },
  },
  {
    id: "exp-marina-bay",
    slug: "marina-bay-sands-skypark",
    title: "Marina Bay Sands SkyPark",
    location: "Singapore",
    category: "sightseeing",
    duration: "2 hours",
    fromPricePaise: 2_300_00,
    image: { src: "/images/darjeeling2.webp", alt: "Placeholder photo for Marina Bay Sands" },
  },
  {
    id: "exp-sentosa",
    slug: "sentosa-island-day",
    title: "Sentosa Island Day",
    location: "Sentosa, Singapore",
    category: "theme-parks",
    duration: "Full day",
    fromPricePaise: 3_999_00,
    image: { src: "/images/landing_image1.webp", alt: "Placeholder photo for Sentosa Island" },
  },
  {
    id: "exp-night-safari",
    slug: "night-safari",
    title: "Night Safari",
    location: "Mandai, Singapore",
    category: "nature",
    duration: "4 hours",
    fromPricePaise: 3_200_00,
    image: { src: "/images/sikkim.webp", alt: "Placeholder photo for the Night Safari" },
  },
  {
    id: "exp-river-cruise",
    slug: "singapore-river-cruise",
    title: "Singapore River Cruise",
    location: "Clarke Quay, Singapore",
    category: "sightseeing",
    duration: "40 minutes",
    fromPricePaise: 1_200_00,
    image: { src: "/images/darjeeling.webp", alt: "Placeholder photo for the river cruise" },
  },
  {
    id: "exp-chinatown-food",
    slug: "chinatown-food-walk",
    title: "Chinatown Food Walk",
    location: "Chinatown, Singapore",
    category: "food",
    duration: "3 hours",
    fromPricePaise: 2_650_00,
    image: { src: "/images/skikkim2.jpeg", alt: "Placeholder photo for the Chinatown food walk" },
  },
  {
    id: "exp-hawker",
    slug: "hawker-centre-tasting",
    title: "Hawker Centre Tasting",
    location: "Singapore",
    category: "food",
    duration: "2 hours",
    fromPricePaise: 1_499_00,
    image: { src: "/images/travle.avif", alt: "Placeholder photo for the hawker centre tasting" },
  },
];
