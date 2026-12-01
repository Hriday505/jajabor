import { SiteHeader } from "@/app/components/layout/site-header";
import Hero from "@/app/components/motion/hero-motion";
import FeaturedDestinations from "@/app/components/section/featured-destinations/featured-destinations";
import HowItWorksSection from "@/app/components/section/how-it-works/how-it-works";
import PopularDestinations from "@/app/components/section/popular-destinations/popular-destinations";
import TestimonialsSection from "@/app/components/section/testimonials/testimonials";
import JourneyCtaSection from "@/app/components/section/journey-cta/journey-cta";
import ExperiencesSection from "@/app/components/section/experiences/experiences";
import IndiaUnseenSection from "@/app/components/section/india-unseen/india-unseen";
import GroupToursSection from "@/app/components/section/group-tours/group-tours";
import { SiteFooter } from "@/app/components/layout/site-footer";
import { JsonLd } from "./components/seo/json-ld";
import { travelAgecySchema, websiteSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={travelAgecySchema} />
      <JsonLd data={websiteSchema} />
      
      <SiteHeader/>    
      <main id="main" tabIndex={-1}>
       
        <Hero/>
        <FeaturedDestinations />
        <ExperiencesSection />
        <HowItWorksSection />
        <PopularDestinations />
        <IndiaUnseenSection />
        <GroupToursSection />
        <TestimonialsSection />
        <JourneyCtaSection />
      </main>

      <SiteFooter />
    </>
  );
}
