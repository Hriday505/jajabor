"use client";
import { works } from "@/data/works";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { createhowitWorksTimeline } from "./how-it-works-timeline";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      createhowitWorksTimeline(sectionRef.current);
    },

    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="w-full bg-white px-4 py-20 text-[#111111] sm:px-7 sm:py-24 lg:px-12 lg:py-30"
    >
      <div className="mx-auto max-w-[1400px]">
        <header className="mx-auto max-w-3xl text-center" data-hiw-heading>
          <h2 className="font-display text-[clamp(3.2rem,6.1vw,4.6rem)] font-semibold uppercase leading-none tracking-[-0.045em]">
            How it works
          </h2>
          <p className="mx-auto font-semibold mt-5 max-w-2xl text-base leading-relaxed text-black/65 sm:text-md">
            From inspiration to booking, we&apos;ve simplified every step so you
            can focus on enjoying the journey, not the planning.
          </p>
        </header>

        <ol className="mt-14 grid gap-5 sm:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {works.map((work) => (
            <li
              key={work.id}
              data-hiw-card
              className="relative flex min-h-[250px] flex-col bg-[#217cf3] px-8 pb-8 pt-9 text-white sm:min-h-[310px] sm:px-9 sm:pb-9 sm:pt-10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-3 bg-[radial-gradient(circle_at_50%_0,#fff_0_5px,transparent_5.5px)] bg-[length:24px_12px] bg-repeat-x"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-3 bg-[radial-gradient(circle_at_50%_100%,#fff_0_5px,transparent_5.5px)] bg-[length:24px_12px] bg-repeat-x"
              />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-3 bg-[radial-gradient(circle_at_0_50%,#fff_0_5px,transparent_5.5px)] bg-[length:12px_24px] bg-repeat-y"
              />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-3 bg-[radial-gradient(circle_at_100%_50%,#fff_0_5px,transparent_5.5px)] bg-[length:12px_24px] bg-repeat-y"
              />

              <div className="relative flex items-center gap-5">
                <span className="font-display grid size-[76px] shrink-0 place-items-center rounded-md bg-[#f260b6] text-3xl font-semibold sm:size-[86px] sm:text-4xl">
                  {work.id}
                </span>
                <h3 className="font-display max-w-[8.5rem] text-2xl font-semibold uppercase leading-[1.05] tracking-[-0.025em] sm:text-[1.7rem]">
                  {work.title}
                </h3>
              </div>

              <p className="relative mt-auto pt-2 text-base leading-relaxed text-white/90 sm:text-md">
                {work.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
