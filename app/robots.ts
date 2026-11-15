// app/robots.ts
// Next.js serves this at /robots.txt automatically.
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/", // API routes — not pages
          "/thank-you", // form success pages — no search value
          "/*?*utm_", // tracking-param duplicates
        ],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
