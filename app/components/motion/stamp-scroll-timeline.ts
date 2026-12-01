import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

interface TimelineConfig {
  scope: React.RefObject<HTMLElement | null> | any;
}

export function createStampTimeline({ scope }: TimelineConfig) {
  if (prefersReducedMotion()) return null;

  const timeline = gsap.timeline({ paused: true });

  // Helper utility function to fetch safe, scoped selectors inside your component

  timeline.from("[data-hero-stamp]", {
    xPercent: -100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
  });

  return timeline;
}
