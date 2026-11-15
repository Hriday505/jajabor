import Image from "next/image";
import Link from "next/link";

import type { PopularDestination } from "@/types/popular-destination";

type DestinationOrbProps = {
  destination: PopularDestination;
  className: string;
};

const responsiveSizes: Record<PopularDestination["size"], string> = {
  small: "(max-width: 639px) 27vw, (max-width: 1023px) 20vw, 150px",
  medium: "(max-width: 639px) 38vw, (max-width: 1023px) 27vw, 240px",
  large: "(max-width: 639px) 45vw, (max-width: 1023px) 32vw, 340px",
};

export default function DestinationOrb({
  destination,
  className,
}: DestinationOrbProps) {
  return (
    <li className={className} data-pd-orb>
      <Link
        href="#plan"
        aria-label={`Plan a trip to ${destination.name}`}
        className="group relative block aspect-square size-full overflow-hidden rounded-full bg-[#dce8ef] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#187cf5] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4e7df]"
      >
        <Image
          src={destination.image.src}
          alt={destination.image.alt}
          fill
          sizes={responsiveSizes[destination.size]}
          className="object-cover"
          style={{ objectPosition: destination.image.position }}
        />
        <span className="sr-only">{destination.name}</span>
      </Link>
    </li>
  );
}
