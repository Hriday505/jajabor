import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function createFooterTimeline(footer: HTMLElement) {

  
  const select = gsap.utils.selector(footer);
  const menus = select<HTMLElement>("[data-footer-menu]");
  const brandMark = select<HTMLElement>("[data-footer-brand-mark]");

  if (prefersReducedMotion()) {
    gsap.set([...menus, ...brandMark], { clearProps: "all" });
    return;
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: footer,
      start: "top 82%",
      once: true,
    },
  });

  timeline
    .from(menus, {
      y: 56,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: "none",
    })
    .fromTo(
      brandMark,
      {
        rotation: -180,
        scale: 0.55,
        opacity: 0,
      },
      {
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 1.15,
        transformOrigin: "center center",
        ease: "back.out(1.8)",
      },
      "-=0.25",
    );
}
