import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { blogPage } from "@/lib/page-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/solutions",
    "/tools",
    "/industries",
    "/case-studies",
    "/pricing",
    "/about",
    "/contact",
    "/contact/success",
    "/faq",
    "/blog",
    "/privacy",
    "/terms",
  ];

  const toolRoutes = [
    "/tools/solution-finder",
    "/tools/roi-calculator",
    "/tools/chat-demo",
    "/tools/workflow",
    "/tools/proposal",
    "/tools/readiness",
    "/tools/portal",
    "/tools/dashboard",
  ];

  const blogRoutes = blogPage.posts.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...toolRoutes, ...blogRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith("/blog/") ? "monthly" : ("monthly" as const),
    priority: route === "" ? 1 : route === "/blog" ? 0.7 : 0.8,
  }));
}
