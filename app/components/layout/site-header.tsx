import Link from "next/link";
import { Search } from "lucide-react";
import { MobileMenu } from "./mobileMenue";
const navItems = ["PACKAGES", "PLANE", "TRAIN", "HOTEL"];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 px-3 pt-2 sm:px-6 sm:pt-3 lg:px-7">
      <div className="paper-header mx-auto flex h-16 max-w-[1440px] items-center justify-between bg-white px-4 text-[#090909] sm:h-[76px] sm:px-7 lg:px-10">
        <MobileMenu></MobileMenu>
        
        <Link
          href="/"
          aria-label="Jajabor home"
          className="text-lg font-black tracking-[-0.06em] sm:text-2xl"
        >
          <span className="text-[#187cf5]">JAJA</span>
          <span className="text-[#f260b6]">✣</span>
          <span className="text-[#187cf5]">BOR</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="font-display hidden items-center gap-5 text-lg font-bold md:flex lg:gap-7">

          {navItems.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="transition-colors hover:text-[#187cf5]"
            >
              {item}
            </Link>
          ))}
        </nav>

        <Link
          href="#plan"
          className="font-display flex items-center gap-2 text-base font-bold sm:text-lg"
        >
          <span>KNOW MORE</span>
          {/* <Search className="size-4 md:hidden" strokeWidth={2.5} /> */}
        </Link>
      </div>
    </header>
  );
}
