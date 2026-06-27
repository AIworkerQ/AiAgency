import { siteConfig } from "@/lib/constants";

/** Central SEO configuration — used by metadata, OG images, and structured data. */
export const seoConfig = {
  siteName: siteConfig.name,
  siteUrl: siteConfig.url,
  defaultTitle: siteConfig.tagline,
  defaultDescription: siteConfig.description,
  locale: "en_US",
  twitterHandle: "@agentai",
  ogImage: {
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — ${siteConfig.tagline}`,
  },
} as const;

export function absoluteUrl(path = ""): string {
  const base = seoConfig.siteUrl.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
