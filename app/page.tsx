import { SiteHeader } from "@/app/components/layout/site-header";
import Hero from "@/app/components/motion/hero-motion";
import FeaturedDestinations from "@/app/components/section/featured-destinations/featured-destinations";
import HowItWorksSection from "@/app/components/section/how-it-works/how-it-works";
import PopularDestinations from "@/app/components/section/popular-destinations/popular-destinations";
import TestimonialsSection from "@/app/components/section/testimonials/testimonials";
import JourneyCtaSection from "@/app/components/section/journey-cta/journey-cta";
import { SiteFooter } from "@/app/components/layout/site-footer";
import { JsonLd } from "./components/seo/json-ld";
import { travelAgecySchema, websiteSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={travelAgecySchema} />
      <JsonLd data={websiteSchema} />

      <main>
        <SiteHeader />
        <Hero />
        <FeaturedDestinations />
        <HowItWorksSection />
        <PopularDestinations />
        <TestimonialsSection />
        <JourneyCtaSection />|
      </main>

      <SiteFooter />
    </>
  );
}
