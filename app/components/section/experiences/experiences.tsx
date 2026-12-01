import Image from "next/image";
import Link from "next/link";
import { Tabs } from "@base-ui/react/tabs";
import { FerrisWheel, Landmark, MapPin, Sparkles, Trees, UtensilsCrossed } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/app/components/ui/section-heading";
import { experienceFilters, experiences } from "@/data/experiences";
import { formatINR } from "@/lib/format";
import type { Experience, ExperienceFilter } from "@/types/experience";

// This file has NO "use client". The Tabs parts from @base-ui are client components
// themselves, so only they ship JavaScript. Everything else renders on the server.
//
// Base UI Tabs gives us the WAI-ARIA tabs pattern for free:
// role="tablist"/"tab"/"tabpanel", aria-selected, and Left/Right arrow keys between tabs.

const filterIcons: Record<ExperienceFilter, LucideIcon> = {
  all: Sparkles,
  "theme-parks": FerrisWheel,
  sightseeing: Landmark,
  nature: Trees,
  food: UtensilsCrossed,
};

// DERIVED DATA: we never store the filtered list anywhere.
// It is calculated from (all experiences + chosen filter) whenever it's needed.
function filterExperiences(list: Experience[], filter: ExperienceFilter) {


  return filter === "all" ? list : list.filter((item) => item.category === filter);
}

export default function ExperiencesSection() {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="bg-[#f4e7df] px-4 py-20 text-[#111111] sm:px-7 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="experiences-heading"
          align="center"
          highlight="Trip-worthy"
          title="experiences"
          subtitle="Handpicked things to do, from theme parks to street food."
        />

        <Tabs.Root defaultValue="all" className="mt-10 lg:mt-14">
          <Tabs.List
            aria-label="Experience categories"
            className="mx-auto flex w-fit max-w-full gap-2 overflow-x-auto rounded-md bg-white p-1.5"
          >
            {experienceFilters.map(({ value, label }) => {
              const Icon = filterIcons[value];
              return (
                <Tabs.Tab
                  key={value}
                  value={value}
                  className="font-display inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm px-4 text-sm font-semibold uppercase text-black/70 transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#126fdf]/40 data-active:bg-[#111111] data-active:text-white"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {/* globals.css has `button { font: inherit }`, which beats Tailwind's
                      font-display on the <button> itself. A span inside is not a button, so it works. */}
                  <span className="font-display">{label}</span>
                </Tabs.Tab>
              );
            })}
          </Tabs.List>

          {experienceFilters.map(({ value }) => (
            <Tabs.Panel
              key={value}
              value={value}
              className="mt-10 rounded-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#126fdf]/40"
            >
              {/* Phone: swipe sideways (8 tall cards stacked would be a very long page).
                  Tablet and up: normal grid. */}
              <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
                {filterExperiences(experiences, value).map((item) => (
                  <li key={item.id} className="w-[78%] shrink-0 snap-start sm:w-auto">
                    <ExperienceCard item={item} />
                  </li>
                ))}
              </ul>
            </Tabs.Panel>
          ))}

          
        </Tabs.Root>
      </div>
    </section>
  );
}

function ExperienceCard({ item }: { item: Experience }) {
  
  return (
    <Link
      href={`/experiences/${item.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-md bg-[#e7f0f6] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#126fdf] focus-visible:ring-offset-2"
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30"
      />

      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-sm bg-white px-2.5 py-1 text-xs font-semibold text-[#111111]">
        <MapPin aria-hidden="true" className="size-3.5 text-[#126fdf]" />
        {item.location}
      </span>

      <div className="absolute inset-x-4 bottom-4 text-white">
        <h3 className="font-display text-2xl font-semibold uppercase leading-none tracking-[-0.02em]">
          {item.title}
        </h3>
        <p className="mt-2 text-sm text-white/90">
          From <strong className="font-semibold text-white">{formatINR(item.fromPricePaise)}</strong> / person
          · {item.duration}
        </p>
      </div>
    </Link>
  );
}
