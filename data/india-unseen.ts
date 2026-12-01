import type { DestinationTile } from "@/types/destination-tile";

// DUMMY DATA. Names copied from the reference design; photos are placeholders from /public.
// When real content arrives, replace image.src AND image.alt together.
export const indiaUnseen: DestinationTile[] = [
  {
    id: "unseen-meghalaya",
    name: "Meghalaya",
    slug: "meghalaya",
    size: "tall",
    image: {
      src: "/images/darjeeling.webp",
      alt: "Hill landscape used as placeholder artwork for Meghalaya",
    },
  },
  {
    id: "unseen-kashmir",
    name: "Kashmir",
    slug: "kashmir",
    size: "normal",
    image: {
      src: "/images/landing_image2.webp",
      alt: "Colourful rowing boats on a calm lake below snowy peaks, placeholder for Kashmir",
    },
  },
  {
    id: "unseen-spiti",
    name: "Spiti Valley",
    slug: "spiti-valley",
    size: "normal",
    image: {
      src: "/images/sikkim.webp",
      alt: "Mountain landscape used as placeholder artwork for Spiti Valley",
    },
  },
  {
    id: "unseen-rajasthan",
    name: "Rajasthan",
    slug: "rajasthan",
    size: "normal",
    image: {
      src: "/images/singapore.jpg",
      alt: "City landmark used as placeholder artwork for Rajasthan",
    },
  },
  {
    id: "unseen-kerala",
    name: "Kerala",
    slug: "kerala",
    size: "wide",
    image: {
      src: "/images/landing_image1.webp",
      alt: "Turquoise river between green forested mountains, placeholder for Kerala",
    },
  },
  {
    id: "unseen-sikkim",
    name: "Sikkim",
    slug: "sikkim",
    size: "normal",
    image: {
      src: "/images/skikkim2.jpeg",
      alt: "Himalayan view used as placeholder artwork for Sikkim",
    },
  },
];
