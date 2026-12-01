"use client";
import { useEffect, useRef, useState } from "react";
import {
  Plane,
  Search,
  Flower,
  ChevronDown,
  Tickets,
} from "lucide-react";
import Image from "next/image";
import { createPreloaderTimeline } from "./preloader-timeline";

const stamps = [
  {
    city: "JAPAN",
    mark: "鳥居",
    color: "from-pink-300 to-fuchsia-500",
    image: "/images/japan.png",
  },
  {
    city: "PARIS",
    mark: "EIFFEL",
    color: "from-sky-400 to-blue-700",
    image: "/images/japan.png",
  },
  {
    city: "SINGAPORE",
    mark: "LION",
    color: "from-pink-400 to-blue-500",
    image: "/images/japan.png",
  },
  {
    city: "ENGLAND",
    mark: "BIG BEN",
    color: "from-blue-500 to-sky-300",
    image: "/images/japan.png",
  },
];

/*
 * Responsive sizing note:
 * Each preview card is a "container" (`@container`). Inside it we size text,
 * gaps and icons with `cqw` units — 1cqw = 1% of the CARD's width (not the
 * screen's). So when the card shrinks on a phone, everything inside shrinks
 * with it, like zooming out a photo, and nothing can spill outside the card.
 * Values were picked so the card looks the same as before at desktop size
 * (~660px wide card → 1cqw ≈ 6.6px).
 */

function StampRow({ compact = false }: { compact?: boolean }) {
  const items = compact ? stamps.slice(0, 3) : stamps;

  return (
    <div className="grid grid-cols-4 gap-[2.5%]">
      {items.map((stamp, index) => (
        <div
          key={stamp.city}
          className={`min-w-0 ${compact && index === 0 ? "col-start-2" : ""}`}
        >
          <p className="mb-[0.6cqw] truncate text-[1.4cqw] font-black">
            {stamp.city}
          </p>
          <div className="relative aspect-[0.72] bg-white p-[6%] shadow-md [clip-path:polygon(0_3%,3%_0,7%_3%,11%_0,15%_3%,19%_0,23%_3%,27%_0,31%_3%,35%_0,39%_3%,43%_0,47%_3%,51%_0,55%_3%,59%_0,63%_3%,67%_0,71%_3%,75%_0,79%_3%,83%_0,87%_3%,91%_0,95%_3%,100%_0,97%_5%,100%_10%,97%_15%,100%_20%,97%_25%,100%_30%,97%_35%,100%_40%,97%_45%,100%_50%,97%_55%,100%_60%,97%_65%,100%_70%,97%_75%,100%_80%,97%_85%,100%_90%,97%_95%,100%_100%,95%_97%,90%_100%,85%_97%,80%_100%,75%_97%,70%_100%,65%_97%,60%_100%,55%_97%,50%_100%,45%_97%,40%_100%,35%_97%,30%_100%,25%_97%,20%_100%,15%_97%,10%_100%,5%_97%,0_100%,3%_95%,0_90%,3%_85%,0_80%,3%_75%,0_70%,3%_65%,0_60%,3%_55%,0_50%,3%_45%,0_40%,3%_35%,0_30%,3%_25%,0_20%,3%_15%,0_10%,3%_5%)]">
            <div
              className={`relative h-full overflow-hidden bg-gradient-to-b ${stamp.color}`}
            >
              <Image
                alt={stamp.city}
                width={200}
                height={200}
                sizes="(min-width: 1024px) 160px, 25vw"
                className="h-full w-full object-cover"
                src={stamp.image}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function MiniHeader() {
  return (
    <div className="relative z-10 mb-[1.5cqw] bg-white">
      <div className="flex items-center justify-between gap-[2cqw] px-[5%] py-[3%] text-[1.2cqw] font-black">
        <span className="shrink-0 text-[2.2cqw] text-[#111621]">
          JAJA<span className="text-[#b2b3b8]">BOR</span>
        </span>
        <div className="flex min-w-0 gap-[4.2cqw]">
          <span>PACKAGES</span>
          <span>PLANE</span>
          <span>TRAIN</span>
          <span>HOTEL</span>
        </div>
        <Search className="size-[2.4cqw] shrink-0" />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-full flex h-[1.5cqw] overflow-hidden"
      >
        {Array.from({ length: 36 }).map((_, index) => (
          <span
            key={index}
            className="h-full min-w-0 flex-1 bg-white [clip-path:polygon(0_0,100%_0,50%_100%)]"
          />
        ))}
      </div>
    </div>
  );
}

function SearchField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-[0.9cqw] bg-white px-[1cqw] py-[1cqw]">
      <span className="flex items-center justify-between gap-[0.5cqw] text-[1.4cqw] text-gray-400">
        {label}
        <ChevronDown className="size-[2cqw] shrink-0 text-black" />
      </span>
      <span className="block truncate text-[1.6cqw] font-extrabold leading-tight">
        {value}
      </span>
    </div>
  );
}

// Shared card frame. `--card-w` is set on the wrapper in <Preloader />.
const cardBase =
  "@container relative h-fit w-[var(--card-w)] shrink-0 border-[clamp(2px,0.35vw,5px)] bg-[#f4e7df]";

function FrontPreview() {
  return (
    <article
      data-preview-card="front"
      className={`${cardBase} z-20 mt-[calc(var(--card-w)*0.45)] sm:mt-[calc(var(--card-w)*0.2)] shadow-[0_35px_100px_rgba(49,20,44,0.35)] lg:mt-50`}
    >
      <MiniHeader />
      <div className="px-[6%] pb-[5%] pt-[6%]">
        <div className="grid grid-cols-[1.15fr_0.85fr] gap-[7%]">
          <div className="min-w-0 text-[6.7cqw] font-black uppercase leading-[0.92] tracking-[-0.06em]">
            Plan. Book. Explore.
            <br />
            <span className="inline-block h-[0.62em] w-[1.35em] rounded-full bg-[#181f33]" />{" "}
            Our adventure
            <br />
            starts here
            <Tickets className="mt-[1.5cqw] size-[7cqw] text-gray-500" />
          </div>
          <div className="min-w-0 pt-[8%] text-[1.4cqw] leading-[1.35]">
            <Flower className="mb-[8%] size-[4cqw]" />

            <p>
              At JAJABOR, we make travel effortless. From dream destinations to
              curated itineraries.
            </p>

            <div className="mt-[8%] grid grid-cols-[1fr_1fr_auto] items-stretch gap-[1cqw]">
              <SearchField label="From" value="Kolkata" />
              <SearchField label="To" value="Darjeeling" />
              <span className="grid aspect-square w-[6cqw] place-items-center self-center rounded-[0.9cqw] bg-blue-500 text-white">
                <Search className="size-[40%]" />
              </span>
            </div>
          </div>
        </div>
        <div className="mt-[4%]">
          <StampRow />
        </div>
        <div className="mt-[6%] flex items-end justify-between gap-[1.5cqw]">
          <div className="text-[5.3cqw] font-black uppercase leading-none tracking-[-0.06em]">
            Milestones
          </div>
          {["10K+", "5K+", "50+", "24/7"].map((number) => (
            <div key={number} className="min-w-0 text-center">
              <strong className="block text-[3.5cqw] leading-tight">
                {number}
              </strong>
              <span className="block whitespace-nowrap text-[1.5cqw] text-black/60">
                Happy travelers
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white px-[6%] py-[4%]">
        <div className="flex items-center justify-between gap-[3cqw]">
          <div className="min-w-0 text-[6cqw] font-black uppercase leading-[0.9] tracking-[-0.06em]">
            Featured
            <br />
            destinations
          </div>
          <div className="flex shrink-0 items-center gap-[2cqw] whitespace-nowrap text-[2cqw] font-bold">
            <span className="rounded-[0.9cqw] bg-[#181f33] px-[3cqw] py-[1.8cqw] text-white">
              EXPLORE MORE
            </span>
            <span>Watch Review</span>
          </div>
        </div>
        <div className="mt-[7%] aspect-[2.35] bg-[url('/images/travle.avif')] bg-cover bg-center" />
      </div>
    </article>
  );
}

function BackPreview() {
  return (
    <article
      data-preview-card="back"
      className={`${cardBase} z-10 -ml-[calc(var(--card-w)*2-(100vw-2rem))] sm:-ml-[calc(var(--card-w)*0.15)] shadow-[0_35px_100px_rgba(49,20,44,0.25)] lg:-ml-[7vw] lg:mt-[clamp(24px,5vw,78px)]`}
    >
      <MiniHeader />
      <div className="px-[7%] pb-[6%] pt-[7%]">
        <div className="text-[6.5cqw] font-black uppercase leading-[0.9] tracking-[-0.06em]">
          What travelers say
          <br />
          about Jajabor
        </div>
        <div className="mt-[8%] grid grid-cols-3 gap-[6%] text-[1.4cqw]">
          {[
            "Our honeymoon became a beautiful story.",
            "Planning our family vacation used to be stressful.",
            "I found places I never would have discovered.",
          ].map((quote, index) => (
            <div key={quote} className="min-w-0">
              <span className="text-[4.3cqw] font-black">“</span>
              <p>{quote}</p>
              <strong className="mt-[12%] block">
                {["EMILY R.", "MAYA S.", "DANIEL K."][index]}
              </strong>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-[7%] bg-blue-500 px-[6%] py-[7%] text-white">
        <div className="text-[6.5cqw] font-black uppercase leading-[0.9] tracking-[-0.05em]">
          Your journey awaits.
          <br />
          Start today!
        </div>
        <div className="mt-[4%] w-[55%]">
          <StampRow compact />
        </div>
        <Plane className="absolute bottom-[12%] right-[8%] size-[12%] rotate-[-16deg]" />
      </div>
      <div className="grid grid-cols-4 gap-[5%] bg-white px-[12%] py-[8%] text-[1.1cqw] font-bold uppercase leading-[1.8]">
        <p>
          Packages
          <br />
          Plane
          <br />
          Train
          <br />
          Hotel
        </p>
        <p>
          Instagram
          <br />
          Twitter
          <br />
          Facebook
          <br />
          LinkedIn
        </p>
        <p>
          Legal
          <br />
          Contact
          <br />
          Cookies
          <br />
          Sitemap
        </p>
        <p>
          About us
          <br />
          Blog
          <br />
          News
          <br />
          Careers
        </p>
      </div>
      <div className="bg-white px-[8%] pb-[8%] text-center text-[13cqw] font-black leading-none text-blue-500">
        <span className="text-pink-400">✣</span> JAJABOR
      </div>
    </article>
  );
}

export function Preloader({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finish = () => {
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new Event("jajabor:preloader-complete"));
      setFinished(true);
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      const timeout = window.setTimeout(finish, 250);

      return () => {
        window.clearTimeout(timeout);
        document.body.style.overflow = previousOverflow;
      };
    }

    const cleanup = createPreloaderTimeline(rootRef.current, finish);

    return () => {
      cleanup();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (finished) document.body.style.overflow = "";
  }, [finished]);

  return (
    <>
      {!finished && (
        <div
          data-preloader-root
          ref={rootRef}
          aria-hidden="true"
          className="fixed inset-0 z-[9999] overflow-x-hidden overflow-y-auto bg-white"
        >
          <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 text-[10px] font-black uppercase tracking-[0.18em] text-black sm:px-8 sm:py-6">
            <div className="overflow-hidden">
              <span data-preloader-title className="block">
                Jajabor / Travel differently
              </span>
            </div>
          </div>

          {/*
           * --card-w = width of ONE card.
           * Phones (<sm): bigger cards (60vw) that overlap more. The back
           * card's left margin is pulled in by exactly (2 cards - screen
           * width), so the pair always fits edge to edge. The front card
           * sits lower (0.45x) so the back card's top stays visible.
           * Height cap (/2.2) keeps the front card above the screen bottom.
           * Tablets (sm): side by side, 1.85 card-widths, 0.15 overlap.
           * Desktop (lg+): the original big "bleeding off the top" layout.
           */}
          <div className="flex min-h-full w-full items-center justify-center px-4 pb-6 pt-14 lg:-mt-40 lg:items-start lg:px-0 lg:pb-16 lg:pt-1">
            <div className="flex w-full max-w-[1240px] items-start justify-center [--card-w:min(60vw,calc((100svh-5.5rem)/2.2))] sm:[--card-w:min(760px,calc((100vw-2rem)/1.85),calc((100svh-5.5rem)/2.15))] lg:w-[94vw] lg:[--card-w:min(46vw,760px)]">
              <FrontPreview />
              <BackPreview />
            </div>
          </div>
        </div>
      )}
      {children}
    </>
  );
}
