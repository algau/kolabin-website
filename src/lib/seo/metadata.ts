import type { Metadata } from "next";

interface BuildMetadataOptions {
  locale: string;
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

const BASE_URL = "https://kolabin.com";

export function buildMetadata({ locale, title, description, path, ogImage }: BuildMetadataOptions): Metadata {
  const url = `${BASE_URL}/${locale}${path}`;
  const defaultOgImage = `${BASE_URL}/og-default.png`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        id: `${BASE_URL}/id${path}`,
        en: `${BASE_URL}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Kolabin",
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
      images: [{ url: ogImage ?? defaultOgImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage ?? defaultOgImage],
    },
  };
}
