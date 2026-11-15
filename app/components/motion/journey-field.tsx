import { ChevronDown, Map, Search, Sparkle } from "lucide-react";

export default function JourneyField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <button
      type="button"
      className="flex h-[54px] min-w-0 flex-1 items-center gap-3 bg-white px-4 text-left shadow-[0_2px_12px_rgb(61_38_29_/_0.03)]"
    >
      <Map className="size-4 shrink-0" strokeWidth={1.7} />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] leading-none text-black/40">
          {label}
        </span>
        <strong className="font-display mt-1 block truncate text-sm font-bold leading-none">
          {value}
        </strong>
      </span>
      <ChevronDown className="size-4 shrink-0 text-black/55" />
    </button>
  );
}
