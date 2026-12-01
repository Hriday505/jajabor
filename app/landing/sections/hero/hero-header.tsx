import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";

// Server component: no state, no JS shipped for it.
// TODO(later): the menu button needs a client-side drawer. Keep THAT part a small client component.
export function HeroHeader() {
  return (
    <header className="relative z-20 flex items-center justify-between px-5 py-4 sm:px-8">
      <button
        type="button"
        aria-label="Open menu"
        className="flex items-center gap-2 rounded-full bg-white/80 py-2 pr-4 pl-2 text-sm text-ink shadow-sm backdrop-blur-md focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none"
      >
        <span className="grid size-8 place-items-center rounded-full bg-white">
          <Menu className="size-4" aria-hidden="true" />
        </span>
        <span className="hidden sm:inline">Menu</span>
      </button>

      <Link href="/" className="font-display text-4xl tracking-wide text-ink ">
        {siteConfig.name}
      </Link>

      <a
        href={whatsappLink(
          "Hi, I'd like help planning a trip to the Himalayas.",
        )}
        className="rounded-full bg-mint px-5 py-2.5 text-sm font-medium text-ink shadow-sm transition hover:brightness-95 focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none"
      >
        Talk to us
      </a>
    </header>
  );
}
