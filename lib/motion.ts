// lib/motion.ts
// ONE place that answers: "Did this visitor ask their device for less motion?"
//
// People turn this on in phone/OS settings (iPhone: Settings → Accessibility → Motion →
// Reduce Motion; Android: "Remove animations"; Windows/macOS have the same switch).
// Usually because big movement on screen makes them dizzy or sick (vestibular disorders).
//
// CSS animations are already handled in globals.css (@media prefers-reduced-motion).
// GSAP runs in JavaScript, so CSS can't stop it. Every GSAP timeline must ask this helper.
//
// WCAG: 2.3.3 Animation from Interactions (level AAA) and good practice for 2.2.2.
// Strictly, AA doesn't demand it. We do it anyway: it's cheap, and motion is the #1
// complaint from people with vestibular disorders.

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion(): boolean {
  

  // On the server there is no window and no user setting, so assume "motion is fine".

  // This helper is only meant to be called in the browser (inside useGSAP / useEffect).

  if (typeof window === "undefined") return false;


  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
  
  
}


