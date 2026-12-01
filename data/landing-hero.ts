import type { HeroContent } from "@/types/landing";

// Content lives here, components only render it.
// TODO(you): every claim below must be TRUE before launch. Edit or delete what isn't.
export const heroContent: HeroContent = {
  eyebrow: "Darjeeling · Kalimpong · Sikkim tour packages from Kolkata",
  headline: ["Stay Close to Nature.", "Far from Everything Else."],
  subheadline:
    "Tell our AI planner what you have in mind. It builds a trip around your days, budget and pace, and our local team makes it real.",
  prompt: {
    label: "Describe the trip you want",
    placeholder: "Where would you like to escape to?",
    ctaLabel: "Ask Agent",
    suggestions: [
      "4 days in Darjeeling for a couple in October, around ₹25,000",
      "Family trip to Gangtok and Pelling with kids, 6 days",
      "Quiet weekend in Kalimpong, leaving from Kolkata",
    ],
  },
  plannerCard: {
    title: "AI Trip Planner",
    items: [
      "Tailored recommendations",
      "Flexible travel schedules",
      "Local insider experiences",
      "Best value options",
    ],
  },
  includesCard: {
    title: "Every trip includes",
    items: [
      "Verified local stays",
      "Sikkim permits handled",
      "Private cab with driver",
      "WhatsApp support on the trip",
    ],
  },
  image: {
    src: "/images/darjeeling.webp",
    alt: "Tea gardens and Himalayan hills near Darjeeling in morning light",
  },
};
