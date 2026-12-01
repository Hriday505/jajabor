import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function JourneyCtaTimeline(section: HTMLElement) {
  if (prefersReducedMotion()) return null;

  const journey = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
      once: true,
    },
  });

  journey
    .fromTo(
      "[data-opd-journey]",
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      },
    )
    .from(
      "[data-journey-card]",
      {
        opacity: 0,
        scale: 0,
        y: 50,
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger: {
          each: 0.18,
          from: "start",
        },
        transformOrigin: "center center",
      },
      "-=0.35",
    );

  return journey;
}
