import type { MetadataRoute } from "next";

const BASE_URL = "https://kolabin.com";
const LOCALES = ["id", "en"] as const;

const staticPaths = [
  "",
  "/services",
  "/services/ai-implementation",
  "/services/tech-solutions",
  "/about",
  "/contact",
  "/work",
  "/pricing",
  "/blog",
  "/faq",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const path of staticPaths) {
      entries.push({
        url: `${BASE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
      });
    }
  }

  return entries;
}
