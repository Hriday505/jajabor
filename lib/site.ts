// lib/site.ts
// Single source of truth for site-wide business details.
// Change a value here → it updates everywhere (header, footer, SEO, schema, sitemap).

export const siteConfig = {
  name: "Jajabor",
  tagline: "A Travel Agency Company which Make Your  Trip Memorable",
  description: "We Arrange trips for couple,family,groups all across the india",
  url: "https://jajabor.in",

  // Location
  city: "Kolkata", // TODO: set your base city1
  region: "West Bengal",
  country: "IN",

  // Contact (store raw digits with country code; format for display separately)
  phone: "+916291369891", // TODO
  phoneDisplay: "+91 6291369891", // TODO
  whatsapp: "916291369891", // TODO: digits only, no "+" (wa.me needs this)
  email: "dhriday505@gmail.com", // TODO

  social: {
    instagram: "https://instagram.com/jajabor.in", // TODO
    linkedin: "https://linkedin.com/company/jajabor", // TODO
    x: "https://x.com/jajabor_in", // TODO
    facebook: "", // leave empty to hide
  },
} as const;

export type SiteConfig = typeof siteConfig;

// ---------- Derived helpers (computed from the config, never hardcoded) ----------

export const telLink = `tel:${siteConfig.phone}`;
export const mailLink = `mailto:${siteConfig.email}`;

export function whatsappLink(
  message = `Hi ${siteConfig.name}, I'd like to discuss a project.`,
) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Absolute URL for a path — useful for canonical tags, OG images, sitemap. */
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

/** Only social links that are actually filled in. */
export const activeSocials = Object.entries(siteConfig.social)
  .filter(([, href]) => Boolean(href))
  .map(([platform, href]) => ({ platform, href }));
