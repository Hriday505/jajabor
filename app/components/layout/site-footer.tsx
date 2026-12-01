import Link from "next/link";

import { footerLegalLinks, footerLinkGroups } from "@/data/footer";
import { FooterMotion } from "./footer-motion";

export function SiteFooter() {
  return (
    <FooterMotion>
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,0.72fr)] lg:gap-x-12">
          <div data-footer-menu className="sm:col-span-2 lg:col-span-1">
            <h2 className="font-display max-w-[260px] text-2xl font-semibold uppercase leading-[1.05]">
              Wellness tips,
              <br />
              straight to your inbox
            </h2>
            <p className="mt-5 max-w-[250px] text-base leading-relaxed text-black/65 sm:text-md">
              Practical advice and uplifting stories to help you care for your
              mind.
            </p>
          </div>

          {footerLinkGroups.map((group) => (
            <nav
              key={group.title}
              data-footer-menu
              aria-label={`${group.title} footer links`}
            >
              <h2 className="sr-only">{group.title}</h2>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-display text-lg font-semibold uppercase leading-none underline-offset-4 transition-colors hover:text-[#187cf5] hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187cf5]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-5 sm:mt-24 sm:flex-row sm:items-center sm:justify-between lg:mt-28">
          <p className="font-display text-base font-semibold uppercase sm:text-lg">
            © All rights reserved / 2026
          </p>

          <nav aria-label="Legal policies">
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {footerLegalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-display text-base font-semibold uppercase underline-offset-4 hover:text-[#187cf5] hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187cf5] sm:text-lg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link
          href="/"
          aria-label="GlobeTrail home"
          className="font-display mt-7 flex w-full items-center justify-center whitespace-nowrap text-[clamp(4rem,14.8vw,13rem)] font-semibold uppercase leading-[0.78] tracking-[-0.065em] text-[#187cf5] focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#187cf5]/40 sm:mt-9"
        >
          <span>JAJA</span>
          <span
            aria-hidden="true"
            data-footer-brand-mark
            className="mx-[0.01em] inline-block translate-y-[-0.015em] text-[0.82em] leading-none text-[#f260b6]"
          >
            ✣
          </span>
          <span>BOR</span>
        </Link>
      </div>
    </FooterMotion>
  );
}
