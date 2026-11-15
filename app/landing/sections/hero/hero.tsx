import Image from "next/image";
import { Check } from "lucide-react";
import { heroContent } from "@/data/landing-hero";
import type { HeroInfoCard } from "@/types/landing";
import { HeroHeader } from "./hero-header";
import { HeroPrompt } from "./hero-prompt";

// Server component. Only <HeroPrompt /> ships client JS.
export function Hero() {
  const {
    eyebrow,
    headline,
    subheadline,
    prompt,
    plannerCard,
    includesCard,
    image,
  } = heroContent;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-svh overflow-hidden bg-white"
    >
      {/* LCP image: `priority` preloads it, `sizes` stops the browser downloading more than needed. */}
      <Image
        src="/images/landing_image2.webp"
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Day-theme wash: keeps text readable and fades into the next white section. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-white/75 via-white/20 to-white"
      />

      <HeroHeader />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 pt-10 text-center sm:pt-16">
        <p className="rounded-full border border-white/70 bg-butter/80 px-4 py-1.5 text-xs font-medium text-ink backdrop-blur-md sm:text-sm">
          {eyebrow}
        </p>

        {/* The ONE h1 on the page. */}
        <h1
          id="hero-heading"
          className="mt-6 font-sans text-[clamp(1.95rem,6vw,4rem)]  lg:text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-medium tracking-tight text-ink"
        >
          <span className="block">{headline[0]}</span>
          <span className="block">{headline[1]}</span>
        </h1>

        <p className="mt-4 max-w-xl text-base text-ink/75 sm:text-lg">
          {subheadline}
        </p>

        <div className="mt-8 flex w-full justify-center">
          <HeroPrompt
            label={prompt.label}
            placeholder={prompt.placeholder}
            ctaLabel={prompt.ctaLabel}
            suggestions={prompt.suggestions}
          />
        </div>
      </div>

      {/* Floating cards: desktop only. On mobile they'd cover the prompt. */}
      <InfoCard
        card={plannerCard}
        className="absolute top-[38%] left-6 hidden xl:block"
      />
      <InfoCard
        card={includesCard}
        className="absolute top-[38%] right-6 hidden xl:block"
      />
    </section>
  );
}

function InfoCard({
  card,
  className,
}: {
  card: HeroInfoCard;
  className?: string;
}) {
  return (
    <aside
      aria-label={card.title}
      className={`w-56 rounded-2xl border border-white/60 bg-white/60 p-4 text-left shadow-[0_8px_30px_rgba(11,43,38,0.08)] backdrop-blur-md ${className ?? ""}`}
    >
      <h2 className="text-sm font-medium text-ink">{card.title}</h2>
      <ul className="mt-3 space-y-2">
        {card.items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-xs text-ink/75"
          >
            <Check className="size-3.5 shrink-0 text-ink" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}
