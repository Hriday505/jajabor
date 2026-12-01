import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function createFeaturedDestinationsTimeline(section: HTMLElement) {
  // This also skips the scroll-linked zoom (parallax) below.
  // Zoom/parallax tied to scrolling is the motion most likely to cause dizziness.
  if (prefersReducedMotion()) return null;

  const intro = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 72%",
      once: true,
    },
  });

  intro
    .from("[data-featured-heading]", {
      x: -90,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    })
    .from(
      "[data-featured-copy]",
      {
        x: 90,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      },
      "<0.08",
    )
    .from(
      "[data-featured-label]",
      {
        y: 55,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
      },
      "-=0.3",
    )
    .from(
      "[data-featured-arrow]",
      {
        y: 30,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
      },
      "<0.12",
    );

  gsap.fromTo(
    "[data-featured-image]",
    { scale: 1 },

    {
      scale: 1.18,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-featured-media]",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    },
  );

  return intro;
}
