import { SiteConfig, activeSocials, absoluteUrl, siteConfig } from "@/lib/site";

export const travelAgecySchema = {
  "@context": "https://schema.org",

  "@type": "TravelAgency",

  "@id": absoluteUrl("/#agency"),

  name: siteConfig.name,

  description: siteConfig.description,

  telephone: siteConfig.phone,

  email: siteConfig.email,

  areaServed: ["North Bengal", "Sikkim", "Manali", "Ladakh"],

  sameAs: activeSocials.map((s) => s.href),
};

export const websiteSchema = {
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": absoluteUrl("/#website"),

  name: siteConfig.name,

  url: siteConfig.url,

  publisher: { "@id": absoluteUrl("/#agency") },
};
