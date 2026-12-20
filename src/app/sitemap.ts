import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { DIVISIONS } from "@/lib/divisions";

// Bump when page content materially changes so crawlers re-fetch.
const LAST_MODIFIED = new Date("2026-12-20");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/divisions`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.8 },
    ...DIVISIONS.map((d) => ({
      url: `${SITE_URL}/divisions/${d.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
