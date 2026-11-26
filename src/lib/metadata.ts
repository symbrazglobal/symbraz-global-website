
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

const SOCIAL_IMAGE = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "Symbraz Global",
} as const;

/**
 * Creates consistent SEO and social sharing metadata for individual pages.
 *
 * Each page supplies its title, description and canonical path.
 * Shared Open Graph and Twitter settings are maintained here.
 */
export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, BRAND.DOMAIN).toString();

  return {
    title,
    description,

    alternates: {
      canonical: path,
    },

    openGraph: {
      type: "website",
      locale: "en_GB",
      url: canonicalUrl,
      siteName: BRAND.NAME_SHORT,
      title,
      description,
      images: [SOCIAL_IMAGE],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}
