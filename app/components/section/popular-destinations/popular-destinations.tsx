"use client";
import Link from "next/link";
import DestinationOrb from "./destination-orb";
import { popularDestinations } from "@/data/popular-destinations";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { DestinationOrbTimeline } from "./destination";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const desktopPlacements = [
  "lg:absolute lg:left-[0%] lg:top-[35%] lg:w-[15%]",
  "lg:absolute lg:left-[14%] lg:top-[4%] lg:w-[24%]",
  "lg:absolute lg:left-[40%] lg:top-[12%] lg:w-[12%]",
  "lg:absolute lg:left-[36%] lg:top-[40%] lg:w-[13%]",
  "lg:absolute lg:left-[50%] lg:top-[35%] lg:w-[17%]",
  "lg:absolute lg:left-[57%] lg:top-[8%] lg:w-[12%]",
  "lg:absolute lg:left-[68%] lg:top-[31%] lg:w-[20%]",
  "lg:absolute lg:left-[83%] lg:top-[16%] lg:w-[9%]",
  "lg:absolute lg:left-[89%] lg:top-[47%] lg:w-[7%]",
  "lg:absolute lg:left-[39%] lg:top-[70%] lg:w-[22%]",
  "lg:absolute lg:left-[887%] lg:top-[61%] lg:w-[11%]",
] as const;

const mobileSizes = {
  small: "w-[68%] justify-self-center",
  medium: "w-[88%] justify-self-center",
  large: "w-full justify-self-center",
} as const;

export default function PopularDestinations() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      return DestinationOrbTimeline(sectionRef.current);
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="popular-destinations"
      aria-labelledby="popular-destinations-heading"
      className="overflow-hidden bg-[#f4e7df] px-4 py-20 text-[#111111] sm:px-7 sm:py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <header className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-20">
          <h2
            id="popular-destinations-heading"
            className="font-display text-[clamp(3.2rem,6.1vw,4.6rem)] font-semibold uppercase leading-[1.04] tracking-[-0.045em]"
            data-pd-heading-left
          >
            Popular
            <br />
            destinations
          </h2>

          <div className="max-w-[660px] lg:pt-2" data-pd-heading-right>
            <p className="max-w-[620px] font-semibold text-base leading-relaxed text-black/70 sm:text-md ">
              Discover our top travel picks of the season — curated places that
              offer unforgettable experiences and unique adventures.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 sm:gap-8">
              <Link
                href="#popular-destination-list"
                className="font-display inline-flex min-h-14 items-center justify-center rounded-md bg-[#187cf5] px-7 text-lg font-semibold uppercase text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
              >
                Explore more
              </Link>
              <span className="font-display text-lg font-semibold uppercase">
                Watch review
              </span>
            </div>
          </div>
        </header>

        <ul
          id="popular-destination-list"
          className="mt-14 grid grid-cols-2 items-center gap-4 sm:mt-16 sm:grid-cols-3 sm:gap-6 lg:relative lg:mt-20 lg:block lg:aspect-[1.9]"
        >
          {popularDestinations.map((destination, index) => (
            <DestinationOrb
              key={destination.id}
              destination={destination}
              className={`relative aspect-square ${mobileSizes[destination.size]} ${desktopPlacements[index]}`}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
