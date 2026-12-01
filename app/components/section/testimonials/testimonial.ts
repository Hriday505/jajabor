import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function TestimonialTimeline(section: HTMLElement) {
  if (prefersReducedMotion()) return null;

  const testimonial = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
      once: true,
    },
  });

  testimonial
    .fromTo(
      "[ data-pd-testimonial]",

      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "back.in" },
    )
    .fromTo(
      "[data-location-testimonial]",

      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "bounce.in" },
    );

  return testimonial;
}
