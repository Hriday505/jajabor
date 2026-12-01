import type { Metadata } from "next";
import { Hero } from "./sections/hero/hero";

// Work-in-progress route. noindex so Google never sees a duplicate of the home page.
// When this replaces app/page.tsx, delete this block.
export const metadata: Metadata = {
  title: "Landing (WIP)",
  robots: { index: false, follow: false },
};

export default function LandingPage() {

  return (

    <main>
      <Hero />
    </main>
    
  );
}
