import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function DestinationOrbTimeline(section: HTMLElement) {
  if (prefersReducedMotion()) return null;

  const destionation = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      once: true,
    },
  });

  destionation
    .fromTo(
      "[data-pd-heading-left]",

      { x: -120, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "back.in" },
    )
    .fromTo(
      "[data-pd-heading-right]",

      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "back.in" },
      "<0.15",
    )
    .fromTo(
      "[data-pd-orb]",
      {
        opacity: 0,
        y: 100,
        scale: 0,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.08,
        ease: "back.out(1.4)",
      },
    );

  return destionation;
}
