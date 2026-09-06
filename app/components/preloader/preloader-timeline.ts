import gsap from "gsap";

export function createPreloaderTimeline(
  
  root: HTMLElement,
  onComplete: () => void,
) {
  const context = gsap.context(() => {


    const timeline = gsap.timeline({

      defaults: { ease: "power3.out" },
      onComplete,

    });

    timeline
      .from("[data-preloader-title]", {
        yPercent: 120,
        duration: 0.7,
      })
      .from(
        "[data-preview-card='back']",
        { yPercent: 0, rotate: 4, opacity: 0, duration: 0.85 },
        "-=0.35",
      )
      .from(
        "[data-preview-card='front']",
        { yPercent: 0, rotate: -4, opacity: 0, duration: 0.85 },
        "<0.08",
      )
      .to("[data-preloader-progress]", {
        scaleX: 1,
        duration: 0.1,
        ease: "power1.inOut",
      })
      .to(
        "[data-preview-card='front']",
        { yPercent: 108, rotate: -2, duration: 0.65, ease: "power2.inOut" },
        "+=0.1",
      )
      .to(
        "[data-preview-card='back']",
        { yPercent: -108, rotate: 2, duration: 0.65, ease: "power2.inOut" },
        "<",
      )
      .to(root, {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
      });

    // return timeline;
  }, root);

  return () => context.revert();
}
