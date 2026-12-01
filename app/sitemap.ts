import { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// ---------- Static pages ----------
// Only list pages you WANT in Google. Skip /thank-you, /admin, 404s, redirects.

export const staticRoutes: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [{ path: "/", priority: 1.0, changeFrequency: "weekly" }];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
