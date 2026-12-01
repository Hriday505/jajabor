import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function createhowitWorksTimeline(section: HTMLElement) {
  if (prefersReducedMotion()) return null;

  const intro = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      once: true,
    },
  });

  intro
    .fromTo(
      "[data-hiw-heading]",

      { y: 100, opacity: 0 },

      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
    )
    .fromTo(
      "[data-hiw-card]",

      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 },
      "-=0.25",
    );

  return intro;
}
