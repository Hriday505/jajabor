"use client";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { JourneyCtaTimeline } from "./journey-cts";
import { journeyCta } from "@/data/journey-cta";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function JourneyCtaSection() {
  const secrtionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!secrtionRef.current) return;

      return JourneyCtaTimeline(secrtionRef.current);
    },
    { scope: secrtionRef },
  );

  return (
    <section
      ref={secrtionRef}
      aria-labelledby="journey-cta-heading"
      className="bg-[linear-gradient(to_bottom,#f4e7df_0_30%,#ffffff_30%_100%)] px-4 py-16 sm:px-7 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="relative mx-auto max-w-[1400px] bg-[#217cf3] px-7 pb-7 pt-10 text-white sm:px-10 sm:pb-8 sm:pt-12 lg:px-12 lg:pt-14">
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

        <div className="relative grid lg:min-h-[350px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative z-30 max-w-[690px]">
            <h2
              id="journey-cta-heading"
              className="font-display text-[clamp(3.2rem,6.1vw,4.6rem)] font-semibold uppercase leading-[1.03] tracking-[-0.04em]"
            >
              Your journey awaits.
              <br />
              Start today !
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
              <Link
                href={journeyCta.primaryAction.href}
                className="font-display inline-flex min-h-14 items-center justify-center rounded-md bg-white px-6 text-lg font-semibold uppercase text-[#217cf3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                {journeyCta.primaryAction.label}
              </Link>
              <Link
                href={journeyCta.secondaryAction.href}
                className="font-display inline-flex min-h-12 items-center text-lg font-semibold uppercase text-white underline-offset-8 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                {journeyCta.secondaryAction.label}
              </Link>
            </div>
          </div>

          <div
            data-opd-journey
            className="relative mt-10 h-[270px] sm:h-[330px] lg:-mt-24 lg:h-[430px]"
          >
            {journeyCta.stamps.map((stamp) => (
              <div
                data-journey-card
                key={stamp.id}
                className={`absolute aspect-[0.72] bg-white p-2 shadow-[0_8px_20px_rgba(0,0,0,0.18)] ${stamp.className}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-2 bg-[radial-gradient(circle_at_50%_0,#217cf3_0_3px,transparent_3.5px)] bg-[length:14px_8px] bg-repeat-x"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2 bg-[radial-gradient(circle_at_50%_100%,#217cf3_0_3px,transparent_3.5px)] bg-[length:14px_8px] bg-repeat-x"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-2 bg-[radial-gradient(circle_at_0_50%,#217cf3_0_3px,transparent_3.5px)] bg-[length:8px_14px] bg-repeat-y"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-2 bg-[radial-gradient(circle_at_100%_50%,#217cf3_0_3px,transparent_3.5px)] bg-[length:8px_14px] bg-repeat-y"
                />
                <div className="relative size-full overflow-hidden bg-[#dce8ef]">
                  <Image
                    src={stamp.src}
                    alt={stamp.alt}
                    fill
                    sizes="(max-width: 639px) 38vw, (max-width: 1023px) 30vw, 240px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-30 flex flex-col gap-3 border-t border-white/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg font-semibold uppercase leading-tight sm:text-xl">
            {journeyCta.supportingText}
          </p>
          <p className="font-display shrink-0 text-lg font-semibold uppercase sm:text-xl">
            {journeyCta.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
