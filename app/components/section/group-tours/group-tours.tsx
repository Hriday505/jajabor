import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/app/components/ui/section-heading";
import { PackageCard } from "@/app/components/cards/package-card";
import { groupTours } from "@/data/group-tours";

// Server component. The card row is a plain CSS scroll on mobile (no carousel JS),
// and a normal 4-column grid on desktop.
export default function GroupToursSection() {

  return (
    
    <section
      id="group-tours"
      aria-labelledby="group-tours-heading"
      className="bg-white px-4 py-20 text-[#111111] sm:px-7 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Banner: photo on top (mobile) or on the right (desktop), text on cream. */}
        <div className="relative overflow-hidden rounded-md bg-[#f4e7df]">
          <div className="relative h-56 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
            <Image
              src="/images/travle.avif"
              alt="A traveller looking out over a mountain lake"
              fill
              sizes="(max-width: 1024px) 100vw, 840px"
              className="object-cover"
            />
            {/* Fades the photo into the cream so the edge looks soft (desktop only). */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-gradient-to-r from-[#f4e7df] via-[#f4e7df]/20 to-transparent lg:block"
            />
          </div>

          <div className="relative px-6 py-10 sm:px-10 lg:max-w-[48%] lg:py-16 lg:pl-12">
            <SectionHeading
              id="group-tours-heading"
              eyebrow="Jajabor group tours"
              highlight="Group tours"
              title="that turn strangers into your people."
              subtitle="Discover incredible places alongside like-minded travellers, with every detail thoughtfully planned by our experts."
            />
            <Link
              href="/group-tours"
              className="font-display mt-8 inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-[#126fdf] px-7 text-lg font-semibold uppercase text-white transition-colors hover:bg-[#0d5bbf] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#126fdf]/40"
            >
              Explore group tours
              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>

        {/* Mobile: swipe sideways (scroll-snap). Desktop: 4 columns. */}
        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-7 sm:px-7 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          {groupTours.map((pkg) => (
            <li key={pkg.id} className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <PackageCard pkg={pkg} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
