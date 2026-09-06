import { SiteHeader } from "@/app/components/layout/site-header";
import Hero from "@/app/components/motion/hero-motion";
import FeaturedDestinations from "@/app/components/section/featured-destinations/featured-destinations";
import HowItWorksSection from "@/app/components/section/how-it-works/how-it-works";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <FeaturedDestinations />
      <HowItWorksSection />
    </main>
  );
}
