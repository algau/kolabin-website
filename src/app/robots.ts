import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN === "kolabin.com";

  if (!isProduction) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/studio" },
    sitemap: "https://kolabin.com/sitemap.xml",
  };
}
