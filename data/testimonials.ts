import type { Testimonial } from "@/types/testimonial";

export const testimonials = [
  {
    id: "sarah-michael",
    quote:
      "GlobeTrail turned my honeymoon into a dream. They handled every detail perfectly, and all we had to do was enjoy the adventure. Truly a stress-free experience!",
    author: "Sarah & Michael",
    location: "Australia",
  },
  {
    id: "emily-r",
    quote:
      "Planning our family vacation used to be stressful, but GlobeTrail made it so easy. Everything from flights to hotel bookings was seamless — and the local tips made our trip unforgettable!",
    author: "Emily R.",
    location: "USA",
  },
  {
    id: "daniel-k",
    quote:
      "I used GlobeTrail for my solo trip to Japan. The curated itinerary saved me hours of research and helped me discover places I never would have found on my own. Best travel decision I made!",
    author: "Daniel K.",
    location: "UK",
  },
] satisfies Testimonial[];
