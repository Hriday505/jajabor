"use client";
import { Search, Sparkle } from "lucide-react";
import DestinationStamp from "./destination-stamp";
import JourneyField from "./journey-field";
import Milestone from "./milestone";
import { destinations } from "@/data/destination";
import { useRef } from "react";
import { createHeroTimeline } from "./hero-timeline";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createStampTimeline } from "./stamp-scroll-timeline";
import { prefersReducedMotion } from "@/lib/motion";

const PRELOADER_COMPLETE_EVENT = "jajabor:preloader-complete";

const Milstone = [
  { id: 1, value: 10, suffix: "K", context: "Trips Planned" },
  { id: 2, value: 5, suffix: "K", context: "Happy Travellers" },
  { id: 3, value: 50, suffix: "+", context: "Countries" },
];

gsap.registerPlugin(ScrollTrigger, useGSAP);

// const staticMilestone = {
//   count: "24/7",
//   context: "Travel Assistance",
// };

export default function Hero() {

  const heroRef = useRef<HTMLElement>(null);

  const stampTrackRef = useRef<HTMLDivElement>(null);

  const countTrackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (context) => {


      // 1. Initialize timelines safely inside the GSAP context scope
      // Both return null when the visitor prefers reduced motion (see lib/motion.ts).
      const timeline = createHeroTimeline({ scope: heroRef });
      const timeline2 = createStampTimeline({ scope: stampTrackRef });


      const playHero = () => timeline?.play();
      const stampplay = () => timeline2?.play();



      // 2. Setup Scroll-driven dynamic counters
      // Reduced motion: skip counting. The HTML already shows the final number (see milestone.tsx).

      if (countTrackRef.current && !prefersReducedMotion()) {

        const counters =  countTrackRef.current.querySelectorAll<HTMLElement>("[data-counter]");

        // The server sends the REAL number ("10K") so Google, no-JS visitors and
        // reduced-motion visitors see it. Only here, when we're about to animate,
        // do we reset it to 0 so it can count up.
        counters.forEach((element) => {

          element.textContent = `0${element.dataset.suffix ?? ""}`;

        });

        const counterTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: countTrackRef.current,
            start: "top 80%",
            once: true,
          },
        });

        counters.forEach((element, index) => {
          const target = Number(element.dataset.value);
          const suffix = element.dataset.suffix ?? "";
          const state = { value: 0 };

          counterTimeline.to(
            state,
            {
              value: target,
              duration: 1.5,
              ease: "power2.out",

              onUpdate: () => {
                element.textContent = `${Math.round(state.value)}${suffix}`;
              },
            },
            index * 0.08,
          );
        });

        counterTimeline.from(
          "[data-static-milestone]",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          0.15,
        );
      }

      // 3. Preloader Event Listener & Layout Refresh Logic

      const handlePreloaderComplete = () => {

        playHero();
        stampplay();

        // Forces ScrollTrigger to recalculate DOM elements positions after preloader finishes

        ScrollTrigger.refresh();
      };

      window.addEventListener(
        PRELOADER_COMPLETE_EVENT,
        handlePreloaderComplete,
      );

      if (!document.querySelector("[data-preloader-root]")) {
        handlePreloaderComplete();
      }

      // 4. Proper Cleanup

      return () => {
        window.removeEventListener(
          PRELOADER_COMPLETE_EVENT,
          handlePreloaderComplete,
        );

        timeline?.kill();
        timeline2?.kill();
      };
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-[760px] overflow-hidden rounded-b-md bg-[#f4e7df] px-4 pb-10 pt-28 text-[#090909] sm:px-7 sm:pb-14 sm:pt-36 lg:min-h-[768px] lg:px-12 lg:pt-[132px]"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <h1 className="font-display max-w-[690px]   text-[clamp(3.2rem,6.1vw,4.6rem)] font-bold uppercase leading-[1.2] tracking-[-0.035em]">
            <span data-hero-line className="inline-block">
              Plan. Book. Explore.
            </span>
            <br />
            <span
              data-hero-circle
              className="mr-[0.12em] inline-block h-[0.72em] w-[1.18em] rounded-full bg-[#187cf5] align-[-0.05em]"
            />
            <span data-hero-line className="inline-block">
              Our adventure
            </span>
            <br />
            <span data-hero-line className="inline-block">
              starts here
            </span>
            <span className="ml-[0.16em] inline-flex align-middle text-[#f260b6]">
              <Sparkle
                data-hero-star
                className="size-[0.68em] fill-current"
                strokeWidth={3}
              />
            </span>
          </h1>

          <div className="max-w-[580px] lg:pt-5">
            <span
              data-hero-star
              className="font-serif text-5xl font-black leading-none"
            >
              *
            </span>
            <p
              data-hero-intro
              className="mt-4 max-w-[510px] text-gray-700 font-semibold text-sm  leading-[1.45] sm:text-base"
            >
              At Jajabor, we make travel effortless. From dream destinations to
              curated itineraries, we help you plan, book, and enjoy every step
              of your journey.
            </p>

            <form
              data-hero-form
              id="plan"
              className="mt-7  flex w-full flex-col gap-2 sm:flex-row rounded-[5px] "
              onSubmit={(event) => event.preventDefault()}
            >
              <JourneyField label="From" value="KOLKATA" />
              <JourneyField label="To" value="DARJEELING" />
              <button
                type="submit"
                aria-label="Search journeys"
                className="grid h-[54px] w-full rounded-[5px] shrink-0 place-items-center bg-[#126fdf]  hover:bg-[#0d5bbf] text-white transition-colors hover:bg-[#126fdf] sm:w-[58px]"
              >
                <Search className="size-5" />
              </button>
            </form>
          </div>
        </div>
        
       <h2 className="sr-only">Popular destinations</h2>

        <div
          data-hero-stamp
          ref={stampTrackRef}
          className="mt-10 py-10 flex w-full gap-3 sm:mt-12 sm:max-w-[720px] sm:gap-5 lg:mt-8 lg:max-w-[790px] lg:gap-2"
        >
          {destinations.map((destination) => (
            <DestinationStamp key={destination.name} {...destination} />
          ))}
        </div>

        <div className="flex justify-between py-22 ">
          <h2 className="font-display max-w-[690px]    text-[clamp(3.2rem,6.1vw,4.6rem)] font-bold uppercase leading-[1.2] tracking-[-0.035em]">
            Milestones
          </h2>

          <div ref={countTrackRef} className="flex gap-22">
            {Milstone.map((mile) => (
              <Milestone
                key={mile.id}
                value={mile.value}
                suffix={mile.suffix}
                context={mile.context}
              ></Milestone>
            ))}
          </div>

          <div data-static-milestone className="flex flex-col -ml-68">
            <p className="font-display text-[clamp(3.2rem,6.1vw,4rem)] font-bold uppercase leading-[1.2] tracking-[-0.035em]">
              24/7
            </p>

            <span>Travel Assistance</span>
          </div>
        </div>
      </div>
    </section>
  );
}
