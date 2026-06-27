import type { Metadata } from "next";
import { siteConfig } from "./constants";
import { absoluteUrl, seoConfig } from "./seo/config";

type PageMetadataOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  /** Set false for admin or no-index pages */
  index?: boolean;
  ogImage?: string;
};

export function createPageMetadata({
  title,
  description,
  path = "",
  keywords = [],
  index = true,
  ogImage,
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = ogImage ?? absoluteUrl("/opengraph-image");

  return {
    title,
    description,
    keywords: [
      "AI agency",
      "AI employees",
      "business automation",
      ...keywords,
    ],
    metadataBase: new URL(seoConfig.siteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: seoConfig.locale,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: seoConfig.ogImage.width,
          height: seoConfig.ogImage.height,
          alt: seoConfig.ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      site: seoConfig.twitterHandle,
      images: [imageUrl],
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

/** Root layout metadata — extended defaults for the entire site. */
export function rootMetadata(): Metadata {
  return {
    title: {
      default: `${siteConfig.name} | ${siteConfig.tagline}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    metadataBase: new URL(seoConfig.siteUrl),
    keywords: [
      "AI agency",
      "AI employees",
      "custom AI development",
      "AI chatbots",
      "business automation",
      "document intelligence",
      "AI consulting",
    ],
    authors: [{ name: siteConfig.name, url: seoConfig.siteUrl }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      url: seoConfig.siteUrl,
      title: siteConfig.tagline,
      description: siteConfig.description,
      siteName: siteConfig.name,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: seoConfig.ogImage.width,
          height: seoConfig.ogImage.height,
          alt: seoConfig.ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.tagline,
      description: siteConfig.description,
      site: seoConfig.twitterHandle,
      images: [absoluteUrl("/opengraph-image")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      // Add when available: google: "your-verification-code",
    },
  };
}

/** Metadata for admin routes — noindex to keep out of search results. */
export function adminMetadata(title = "Admin"): Metadata {
  return {
    title,
    robots: { index: false, follow: false },
  };
}
