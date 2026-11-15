"use client";
import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Plane,
  Search,
  Sparkles,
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

function StampRow({ compact = false }: { compact?: boolean }) {
  const items = compact ? stamps.slice(0, 3) : stamps;

  return (
    <div className="grid grid-cols-4 gap-[2.5%]">
      {items.map((stamp, index) => (
        <div
          key={stamp.city}
          className={compact && index === 0 ? "col-start-2" : ""}
        >
          <p className="mb-1 text-[clamp(5px,0.65vw,10px)] font-black">
            {stamp.city}
          </p>
          <div className="relative aspect-[0.72] bg-white p-[6%] shadow-md [clip-path:polygon(0_3%,3%_0,7%_3%,11%_0,15%_3%,19%_0,23%_3%,27%_0,31%_3%,35%_0,39%_3%,43%_0,47%_3%,51%_0,55%_3%,59%_0,63%_3%,67%_0,71%_3%,75%_0,79%_3%,83%_0,87%_3%,91%_0,95%_3%,100%_0,97%_5%,100%_10%,97%_15%,100%_20%,97%_25%,100%_30%,97%_35%,100%_40%,97%_45%,100%_50%,97%_55%,100%_60%,97%_65%,100%_70%,97%_75%,100%_80%,97%_85%,100%_90%,97%_95%,100%_100%,95%_97%,90%_100%,85%_97%,80%_100%,75%_97%,70%_100%,65%_97%,60%_100%,55%_97%,50%_100%,45%_97%,40%_100%,35%_97%,30%_100%,25%_97%,20%_100%,15%_97%,10%_100%,5%_97%,0_100%,3%_95%,0_90%,3%_85%,0_80%,3%_75%,0_70%,3%_65%,0_60%,3%_55%,0_50%,3%_45%,0_40%,3%_35%,0_30%,3%_25%,0_20%,3%_15%,0_10%,3%_5%)]">
            <div
              className={`relative grid h-full place-items-center overflow-hidden bg-gradient-to-b ${stamp.color} text-center text-[clamp(7px,1vw,17px)] font-black text-white`}
            >
              <Image
                alt="japan"
                width={200}
                className=""
                height={200}
                src={stamp.image}
              ></Image>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function MiniHeader() {
  return (
    <div className="relative z-10 mb-[clamp(5px,0.8vw,10px)] bg-white">
      <div className="flex items-center justify-between px-[5%] py-[3%] text-[clamp(5px,0.55vw,9px)] font-black">
        <span className="text-[clamp(8px,1vw,16px)] text-[#111621]">
          JAJA<span className="text-[#b2b3b8]">BOR</span>
        </span>
        <div className="flex gap-[clamp(8px,2vw,28px)]">
          <span>PACKAGES</span>
          <span>PLANE</span>
          <span>TRAIN</span>
          <span>HOTEL</span>
        </div>
        <Search className="size-[3%] min-h-2 min-w-2" />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-full flex h-[clamp(5px,0.8vw,10px)] overflow-hidden"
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

function FrontPreview() {
  return (
    <article
      data-preview-card="front"
      className="relative z-20 mt-50 h-fit w-[min(46vw,760px)] min-w-[270px] shrink-0 border-[clamp(2px,0.35vw,5px)] bg-[#f4e7df] shadow-[0_35px_100px_rgba(49,20,44,0.35)]"
    >
      <MiniHeader />
      <div className="px-[6%] pb-[5%] pt-[6%]">
        <div className="grid grid-cols-[1.15fr_0.85fr] gap-[7%]">
          <div className="text-[clamp(20px,3.1vw,48px)] font-black uppercase leading-[0.92] tracking-[-0.06em]">
            Plan. Book. Explore.
            <br />
            <span className="inline-block h-[0.62em] w-[1.35em] rounded-full bg-[#181f33]" />{" "}
            Our adventure
            <br />
            starts here{" "}
            <span className="text-gray-500">
              {" "}
              <Tickets className="w-12 h-12"></Tickets>
            </span>
          </div>
          <div className="pt-[8%] text-[clamp(5px,0.65vw,10px)] leading-[1.35]">
            <Flower className="mb-[8%] size-[9%] min-h-3 min-w-3" />

            <p>
              At JAJABOR, we make travel effortless. From dream destinations to
              curated itineraries.
            </p>

            <div className="flex gap-2">
              <div className="mt-[8%]  h-11 w-35 bg-white rounded-md ">
                <span className="flex flex-1 text-gray-400     text-md items-center gap-1 mt-1 px-[8%] justify-between">
                  From{" "}
                  <ChevronDown className="size-[12%] py-[7%] text-black leading-6" />
                </span>
                <span className="flex flex-1 font-extrabold   text-[12px] items-center gap-1  px-[8%] -mt-2 justify-between">
                  Kolkata
                </span>
              </div>

              <div className="mt-[8%]  h-11 w-35 bg-white rounded-md ">
                <span className="flex flex-1 text-gray-400     text-md items-center gap-1 mt-1 px-[8%] justify-between">
                  To{" "}
                  <ChevronDown className="size-[12%] py-[7%] text-black leading-6" />
                </span>
                <span className="flex flex-1 font-extrabold   text-[12px] items-center gap-1  px-[8%] -mt-2 justify-between">
                  Darjeeling
                </span>
              </div>

              <div className="mt-[8%] flex h-10 w-3 bg-white rounded-md">
                <span className="grid aspect-square place-items-center rounded-md bg-blue-500 text-white">
                  <Search className="size-[35%] " />
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-[4%]">
          <StampRow />
        </div>
        <div className="mt-[6%] flex items-end justify-between">
          <div className="text-[clamp(16px,2.7vw,35px)] font-black uppercase tracking-[-0.06em]">
            Milestones
          </div>
          {["10K+", "5K+", "50+", "24/7"].map((number) => (
            <div key={number} className="text-center">
              <strong className="block text-[clamp(10px,1.6vw,25px)]">
                {number}
              </strong>
              <span className="text-[clamp(10px,0.48vw,8px)] text-black/60">
                Happy travelers
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white px-[6%] py-[4%]">
        <div className="flex items-start gap-18 justify-between">
          <div>
            <div className="text-[clamp(17px,2.8vw,44px)] font-black uppercase leading-[0.9] tracking-[-0.06em]">
              Featured
              <br />
              destinations
            </div>
          </div>
          <div className="flex gap-3 w-full">
            <button className="mt-[4%]  rounded-md h-10 w-40 bg-[#181f33] px-[5%]text-[14px] font-bold text-white">
              {" "}
              <span className="text-[14px]">EXPLORE MORE</span>
            </button>
            <span className="text-[14px] font-bold leading-16 ">
              Watch Review
            </span>
          </div>
        </div>
        <div className="mt-[7%] aspect-[2.35]  bg-[url('/images/travle.avif')] bg-cover bg-center " />
      </div>
    </article>
  );
}

function BackPreview() {
  return (
    <article
      data-preview-card="back"
      className="relative z-10 -ml-[7vw] mt-[clamp(24px,5vw,78px)] h-fit w-[min(46vw,760px)] min-w-[270px] shrink-0 border-[clamp(2px,0.35vw,5px)] bg-[#f4e7df] shadow-[0_35px_100px_rgba(49,20,44,0.25)]"
    >
      <MiniHeader />
      <div className="px-[7%] pb-[6%] pt-[7%]">
        <div className="text-[clamp(18px,3vw,46px)] font-black uppercase leading-[0.9] tracking-[-0.06em]">
          What travelers say
          <br />
          about Jajabor
        </div>
        <div className="mt-[8%] grid grid-cols-3 gap-[6%] text-[clamp(5px,0.65vw,10px)]">
          {[
            "Our honeymoon became a beautiful story.",
            "Planning our family vacation used to be stressful.",
            "I found places I never would have discovered.",
          ].map((quote, index) => (
            <div key={quote}>
              <span className="text-[clamp(14px,2vw,30px)] font-black">“</span>
              <p>{quote}</p>
              <strong className="mt-[12%] block">
                {["EMILY R.", "MAYA S.", "DANIEL K."][index]}
              </strong>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-[7%] bg-blue-500 px-[6%] py-[7%] text-white">
        <div className="text-[clamp(18px,3vw,48px)] font-black uppercase leading-[0.9] tracking-[-0.05em]">
          Your journey awaits.
          <br />
          Start today!
        </div>
        <div className="mt-[4%] w-[55%]">
          <StampRow compact />
        </div>
        <Plane className="absolute bottom-[12%] right-[8%] size-[12%] rotate-[-16deg]" />
      </div>
      <div className="grid grid-cols-4 gap-[5%] bg-white px-[12%] py-[8%] text-[clamp(4px,0.5vw,8px)] font-bold uppercase leading-[1.8]">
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
      <div className="bg-white px-[8%] pb-[8%] text-center text-[clamp(30px,6vw,90px)] font-black leading-none text-blue-500">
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

          <div className="flex min-h-full w-full items-start justify-center pb-16 pt-1 -mt-40">
            <div className="flex w-[168vw] max-w-[1240px] items-start justify-center sm:w-[112vw] lg:w-[94vw]">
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
