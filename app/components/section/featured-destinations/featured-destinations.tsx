"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { createFeaturedDestinationsTimeline } from "./featured-destinations-timeline";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FeaturedDestinations() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      createFeaturedDestinationsTimeline(sectionRef.current);
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="overflow-hidden bg-white px-4 py-20 text-[#101010] sm:px-7 sm:py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-20">
          <div className="overflow-hidden">
            <h2
              data-featured-heading
              className="font-display text-[clamp(3.2rem,6.1vw,4.6rem)] font-semibold uppercase leading-[1.05] tracking-[-0.045em]"
            >
              Featured
              <br />
              destinations
            </h2>
          </div>

          <div data-featured-copy className="max-w-[660px] lg:pt-2">
            <p className="max-w-[620px] font-semibold lg:py-2 text-base leading-relaxed text-black/70 sm:text-md">
              Explore the world&apos;s most loved cities, mountains, and hidden
              gems — all handpicked to match your travel style.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4 sm:gap-7">
              <Link
                href="/destinations"
                className="font-display inline-flex min-h-14 items-center justify-center rounded-md bg-[#187cf5] px-7 text-lg font-bold uppercase text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                Explore more
              </Link>
              <h2 className="font-display  py-8 min-h-14 text-lg font-bold uppercase underline-offset-4 transition-colors hover:text-[#187cf5] hover:underline">
                Watch review
              </h2>
            </div>
          </div>
        </div>

        <div
          data-featured-media
          className="postage-frame relative mt-14 aspect-[1.05] overflow-hidden bg-[#e7f0f6] sm:mt-16 sm:aspect-[1.55] lg:mt-24 lg:aspect-[2.18]"
        >
          <Image
            data-featured-image
            src="/images/travle.avif"
            alt="A traveller enjoying a tropical mountain and lake landscape"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 94vw, 1400px"
            className="scale-100 object-cover object-center will-change-transform"
          />

          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 via-black/8 to-transparent" />
        </div>
      </div>
    </section>
  );
}
