import Image from "next/image";
import { ChevronRight, Plane, Star } from "lucide-react";
import { formatINR } from "@/lib/format";
import { getDiscount } from "@/lib/pricing";
import { whatsappLink } from "@/lib/site";
import type { RouteStop, TripPackage } from "@/types/package";

// Reusable package card. Used by the Group Tours section now,
// and later by the AI trip finder results. Server component: no state, no clicks.

const MAX_STOPS_SHOWN = 2;

export function PackageCard({ pkg }: { pkg: TripPackage }) {
  const discount = getDiscount(pkg.pricePaise, pkg.originalPricePaise);
  const shownStops = pkg.route.slice(0, MAX_STOPS_SHOWN);
  const hiddenStops = pkg.route.length - shownStops.length;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md bg-white shadow-[0_10px_30px_rgba(17,17,17,0.08)] ring-1 ring-black/5">
      <div className="relative aspect-[4/3] bg-[#e7f0f6]">
        <Image
          src={pkg.image.src}
          alt={pkg.image.alt}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 340px"
          className="object-cover"
        />

        {pkg.badge && (
          // Black text on pink: white text on this pink fails contrast at small sizes.
          <span className="font-display absolute left-3 top-3 rounded-sm bg-[#f260b6] px-2.5 py-1 text-xs font-semibold uppercase text-[#111111]">
            {pkg.badge}
          </span>
        )}

        {pkg.flightsIncluded && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-white px-2.5 py-1 text-xs font-semibold text-[#111111]">
            <Plane aria-hidden="true" className="size-3.5 text-[#126fdf]" />
            Flights included
          </span>
        )}

        <span className="font-display absolute bottom-3 left-3 rounded-sm bg-black/80 px-2.5 py-1 text-sm font-semibold uppercase text-white">
          <span aria-hidden="true">
            {pkg.days}D &amp; {pkg.nights}N
          </span>
          <span className="sr-only">
            {pkg.days} days, {pkg.nights} nights
          </span>
        </span>

        {pkg.rating && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-sm bg-white px-2.5 py-1 text-xs font-semibold text-[#111111]">
            <span aria-hidden="true" className="inline-flex items-center gap-1">
              {pkg.rating.value}
              <Star className="size-3.5 fill-[#0f7a4f] text-[#0f7a4f]" />
              <span className="text-black/60">| {pkg.rating.count}</span>
            </span>
            <span className="sr-only">
              Rated {pkg.rating.value} out of 5 from {pkg.rating.count} reviews
            </span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug">{pkg.title}</h3>

        <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-black/70">
          {shownStops.map((stop, index) => (
            <Stop key={stop.place} stop={stop} withArrow={index > 0} />
          ))}
          {hiddenStops > 0 && (
            <span className="font-semibold">
              <span aria-hidden="true">+{hiddenStops}</span>
              <span className="sr-only">and {hiddenStops} more stops</span>
            </span>
          )}
        </p>

        <div className="mt-auto border-t border-dashed border-black/15 pt-4">
          {discount && pkg.originalPricePaise && (
            <div className="flex items-center justify-between gap-3">
              {/* Screen readers usually don't announce strikethrough, so we say it in words. */}
              <p className="text-sm text-black/60">
                <span className="sr-only">Original price </span>
                <s>{formatINR(pkg.originalPricePaise)}</s>
              </p>
              <p className="rounded-sm border border-[#0f7a4f]/40 bg-[#e8f6ef] px-2 py-0.5 text-xs font-semibold uppercase text-[#0b5e3c]">
                {formatINR(discount.amountPaise)} off
              </p>
            </div>
          )}

          <p className="mt-1">
            <span className="sr-only">Price now </span>
            <span className="font-display text-2xl font-semibold">{formatINR(pkg.pricePaise)}</span>
            <span className="text-sm text-black/70"> / adult</span>
          </p>

          {/* No backend yet, so the lead goes to WhatsApp. Later: a real callback form. */}
          <a
            href={whatsappLink(`Hi Jajabor, please call me back about "${pkg.title}".`)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md border-2 border-[#126fdf] px-4 text-base font-semibold uppercase text-[#126fdf] transition-colors hover:bg-[#126fdf] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#126fdf]/40"
          >
            Request callback
            {/* Every card has the same button text, so we add which tour it is (WCAG 2.4.4). */}
            <span className="sr-only">
              {" "}
              for {pkg.title}, on WhatsApp (opens in a new tab)
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

function Stop({ stop, withArrow }: { stop: RouteStop; withArrow: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {withArrow && <ChevronRight aria-hidden="true" className="size-3.5 text-black/40" />}
      <span className="font-semibold text-[#0d5bbf]">
        <span aria-hidden="true">{stop.days}D</span>
        <span className="sr-only">{stop.days} days in</span>
      </span>
      {stop.place}
    </span>
  );
}
