import { cn } from "@/lib/utils";
import type { SectionTitleProps } from "@/types/sectionTitle";

// Server component (no "use client"): it has no clicks and no state, so it sends zero JS.
//
// Colours were checked for contrast (WCAG 1.4.3):
// - Eyebrow is SMALL text, so it needs 4.5:1. #0d5bbf passes on white AND on cream (#f4e7df).
// - Highlight is LARGE text, so 3:1 is enough. The site blue #187cf5 passes on both.
export function SectionHeading({
  id,
  title,
  highlight,
  eyebrow,
  subtitle,
  align = "left",
  className,
}: SectionTitleProps) {
  const centered = align === "center";

  return (
    <header className={cn(centered && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#0d5bbf]",
            centered && "justify-center",
          )}
        >
          {eyebrow}
          {/* The little line after the label is decoration only. */}
          <span aria-hidden="true" className="h-px w-10 bg-current" />
        </p>
      )}

      <h2
        id={id}
        className="font-display text-[clamp(3.2rem,6.1vw,4.6rem)] font-semibold uppercase leading-[1.04] tracking-[-0.045em]"
      >
        {highlight && <span className="text-[#187cf5]">{highlight} </span>}
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base font-semibold leading-relaxed text-black/70",
            centered && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
