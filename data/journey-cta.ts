import type { JourneyCtaContent } from "@/types/journey-cta";

export const journeyCta = {
  title: "Your journey awaits. Start today!",
  primaryAction: {
    label: "Plan my trip now",
    href: "#plan",
  },
  secondaryAction: {
    label: "Explore more",
    href: "#popular-destinations",
  },
  supportingText:
    "Join thousands of travelers already exploring with GlobeTrail",
  signature: "Best travel",
  stamps: [
    {
      id: "journey-sikkim",
      src: "/images/sikkim.webp",
      alt: "Green mountain destination",
      className:
        "left-[3%] top-[16%] w-[42%] -rotate-2 sm:left-[7%] sm:w-[38%] lg:left-[0%] lg:top-[9%] lg:w-[42%]",
    },
    {
      id: "journey-darjeeling",
      src: "/images/darjeeling2.webp",
      alt: "Mountain town destination",
      className:
        "left-[31%] top-[34%] z-20 w-[43%] rotate-[7deg] sm:left-[35%] sm:w-[39%] lg:left-[28%] lg:top-[29%] lg:w-[43%]",
    },
    {
      id: "journey-singapore",
      src: "/images/singapore.jpg",
      alt: "Colorful city landmark",
      className:
        "right-[1%] top-[2%] z-10 w-[40%] -rotate-[5deg] sm:right-[5%] sm:w-[36%] lg:right-[0%] lg:top-0 lg:w-[40%]",
    },
  ],
} satisfies JourneyCtaContent;
