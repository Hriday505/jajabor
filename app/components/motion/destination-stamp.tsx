import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function DestinationStamp({
  name,
  image,
  alt,
  rotation = 0,
}: {
  name: string;
  image: string;
  alt: string;
  rotation?: number;
}) {
  return (
    <article
      data-stamp-card
      className="shrink-0"
      style={{
        rotate: `${rotation}deg`,
      }}
    >
      <h2 className="font-display mb-3 text-base font-bold sm:text-lg">
        {name}
      </h2>
      <div className="postage-frame relative aspect-[0.8] w-55 bg-white p-[7%] drop-shadow-[0_5px_4px_rgba(65,38,30,0.08)]">
        <div className="relative h-full w-full overflow-hidden bg-[#247df3]">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 640px) 30vw, (max-width: 1024px) 24vw, 240px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </article>
  );
}
