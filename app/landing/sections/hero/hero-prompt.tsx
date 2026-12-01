"use client";

// This is the AI's front door and the ONLY interactive part of the hero.
// Everything else in the hero is a server component. Keeping the client
// boundary this small is the main Next.js performance habit to learn here.

import { useId, useState } from "react";
import { Sparkles } from "lucide-react";

type HeroPromptProps = {
  label: string;
  placeholder: string;
  ctaLabel: string;
  suggestions: readonly string[];
};

export function HeroPrompt({
  label,
  placeholder,
  ctaLabel,
  suggestions,
}: HeroPromptProps) {
  const inputId = useId();
  const errorId = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // TODO(you) 1 - VALIDATE. Use zod (already installed): trim the text,
    //   require 8-300 characters, and call setError("...") with a friendly message.
    //   Why: never trust input, even from your own form. The server will re-validate later.
    //
    // TODO(you) 2 - HAND OFF. For now: router.push(`/plan-my-trip?q=${encodeURIComponent(text)}`)
    //   (import useRouter from "next/navigation"). Later this opens the AI assistant instead.
    //   Think about: why encodeURIComponent? What if the user types "&" or "#"?
    //
    // TODO(you) 3 - MEASURE. When analytics exists, call track("trip_planner_start", { source: "hero" }).
    //   Leave a comment here so you remember.
    void setError;
  }

  return (
    <div className="w-full max-w-xl">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-full border border-white/70 bg-white/75 p-1.5 shadow-[0_10px_40px_rgba(11,43,38,0.12)] backdrop-blur-md"
      >
        <label htmlFor={inputId} className="sr-only">
          {label}
        </label>
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          maxLength={300}
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-ink placeholder:text-ink/50 focus:outline-none sm:text-base"
        />
        <button
          type="submit"
          className="flex shrink-0 items-center gap-2 rounded-full bg-mint px-4 py-2.5 text-sm font-medium text-ink transition hover:brightness-95 focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none sm:px-5"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          {ctaLabel}
        </button>
      </form>

      {/* role="alert" makes screen readers announce the message when it appears */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 px-4 text-left text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <ul className="mt-3 space-y-1 rounded-2xl border border-white/60 bg-white/55 p-2 text-left backdrop-blur-md">
        {suggestions.map((suggestion) => (
          <li key={suggestion}>
            <button
              type="button"
              onClick={() => {
                setValue(suggestion);
                setError(null);
              }}
              className="w-full rounded-xl px-3 py-2 text-left text-sm text-ink/80 transition hover:bg-butter/70 focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none"
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
