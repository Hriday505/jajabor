import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/app/components/ui/section-heading";
import { indiaUnseen } from "@/data/india-unseen";
import type { DestinationTileSize } from "@/types/destination-tile";

// Server component: only links, no clicks to handle → zero JavaScript sent.
//
// HOW THE BENTO GRID WORKS
// - Mobile: 2 columns. Desktop (lg): 4 columns. Every row has a fixed height (auto-rows).
// - "tall" tiles take 2 rows, "wide" tiles take 2 columns.
// - grid-flow-dense: if a wide tile can't fit in a row, the browser fills the gap
//   with a later small tile instead of leaving a hole.
const sizeClasses: Record<DestinationTileSize, string> = {
  tall: "row-span-2",
  wide: "col-span-2",
  normal: "",
};

// How wide each image is on screen, so next/image downloads the right size.
const imageSizes: Record<DestinationTileSize, string> = {
  tall: "(max-width: 1024px) 50vw, 25vw",
  wide: "(max-width: 1024px) 100vw, 50vw",
  normal: "(max-width: 1024px) 50vw, 25vw",
};

export default function IndiaUnseenSection() {
  return (
    <section
      id="india-unseen"
      aria-labelledby="india-unseen-heading"
      className="bg-white px-4 py-20 text-[#111111] sm:px-7 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="india-unseen-heading"
          eyebrow="Beyond the usual"
          highlight="India"
          title="You haven't seen yet."
        />

        <ul className="mt-12 grid grid-flow-dense auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:gap-4 lg:mt-16 lg:auto-rows-[270px] lg:grid-cols-4 lg:gap-5">
          {indiaUnseen.map((tile) => (
            <li key={tile.id} className={sizeClasses[tile.size]}>
              <Link
                href={`/destinations/${tile.slug}`}
                className="group relative block h-full overflow-hidden rounded-md bg-[#e7f0f6] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#126fdf] focus-visible:ring-offset-2"
              >
                <Image
                  src={tile.image.src}
                  alt={tile.image.alt}
                  fill
                  sizes={imageSizes[tile.size]}
                  // motion-safe: = only zoom on hover if the visitor did NOT ask for reduced motion.
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                />
                {/* Dark fade at the bottom so the white name is readable on any photo. */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                />
                {/* REAL text, not text painted into the image (WCAG 1.4.5). */}
                <h3 className="font-display absolute bottom-4 left-4 right-4 text-2xl font-semibold uppercase leading-none tracking-[-0.02em] text-white sm:bottom-6 sm:left-6 sm:text-3xl lg:text-4xl">
                  {tile.name}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
