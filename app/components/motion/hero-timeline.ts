import gsap, { selector } from "gsap";
import React from "react";
import { prefersReducedMotion } from "@/lib/motion";

interface TimelineConfig {
  scope: React.RefObject<HTMLElement | null> | any;
}

export function createHeroTimeline({ scope }: TimelineConfig) {
  // Reduced motion: no timeline at all, so the hero text simply stays visible.
  if (prefersReducedMotion()) return null;

  const timeline = gsap.timeline({ paused: true });

  // Helper utility function to fetch safe, scoped selectors inside your component
  const selector = gsap.utils.selector(scope);

  timeline
    .from(selector("[data-hero-line]"), {
      yPercent: 120,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power4.out",
    })
    .from(
      selector("[data-hero-circle]"),
      {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.6,
        ease: "power3.out",
      },
      "-=0.45",
    )
    .from(
      selector("[data-hero-star]"),
      {
        opacity: 0,
        rotation: 360,
        duration: 0.7,
        stagger: 0.12,
        ease: "power4.out",
      },
      "<",
    )
    .from(
      selector("[data-hero-intro]"),
      {
        yPercent: 120,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power4.out",
      },
      "<",
    )
    .from(
      selector("[data-hero-form]"),
      {
        yPercent: 120,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power4.out",
      },
      "<",
    );

  return timeline;
}
