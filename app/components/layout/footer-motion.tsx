"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { createFooterTimeline } from "./footer-timeline";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FooterMotionProps = {
  children: ReactNode;
};

export function FooterMotion({ children }: FooterMotionProps) {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!footerRef.current) return;

      createFooterTimeline(footerRef.current);
    },
    { scope: footerRef },
  );

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden bg-white px-4 pb-8 pt-16 text-[#111111] sm:px-7 sm:pb-10 sm:pt-20 lg:px-12 lg:pb-12 lg:pt-24"
    >
      {children}
    </footer>
  );
}
