"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { testimonials } from "@/data/testimonials";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TestimonialTimeline } from "./testimonial";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      TestimonialTimeline(sectionRef.current);
    },

    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-[#f4e7df] px-4 py-20 text-[#111111] sm:px-7 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="testimonials-heading"
            className="font-display max-w-[780px] text-[clamp(3.2rem,6.1vw,4.6rem)] font-semibold uppercase leading-[1.02] tracking-[-0.045em]"
          >
            What travelers say
            <br />
            about Jajabor
          </h2>

          <div
            aria-hidden="true"
            className="flex shrink-0 gap-3 sm:pb-1 lg:pb-3"
          >
            <span className="grid size-12 place-items-center rounded-md bg-black text-white sm:size-14">
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </span>
            <span className="grid size-12 place-items-center rounded-md bg-black text-white sm:size-14">
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </span>
          </div>
        </header>

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-x-10 lg:mt-20 lg:grid-cols-3 lg:gap-x-[clamp(3rem,8vw,9rem)]">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.id}
              data-pd-testimonial
              className="flex min-h-[270px] max-w-[410px] flex-col"
            >
              <span
                aria-hidden="true"
                className="font-display h-12 text-6xl font-semibold leading-none"
              >
                “
              </span>

              <p className="text-lg leading-[1.45] text-black/80 sm:text-md">
                {testimonial.quote}
              </p>

              <footer className="mt-auto pt-7">
                <cite className="not-italic">
                  <span className="font-display block text-xl font-semibold uppercase leading-none">
                    {testimonial.author}
                  </span>
                  <span
                    data-location-testimonial
                    className="mt-1.5 block text-sm text-black/65"
                  >
                    {testimonial.location}
                  </span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
