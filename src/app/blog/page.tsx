import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/metadata";
import { blogPage } from "@/lib/page-content";
import { getPublishedBlogPosts } from "@/lib/content";
import { webPageSchema } from "@/lib/seo/structured-data";
import { ArrowRight, Clock } from "lucide-react";

export const revalidate = 60;

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "AI insights, guides, and tutorials on business automation, AI employees, document intelligence, and sales automation.",
  path: "/blog",
  keywords: ["AI blog", "AI guides", "business automation articles"],
});

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <PageLayout>
      <JsonLd
        data={webPageSchema({
          title: "Blog",
          description: blogPage.hero.description,
          path: "/blog",
        })}
      />
      <PageHero
        badge={blogPage.hero.badge}
        title={blogPage.hero.title}
        description={blogPage.hero.description}
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <GlassCard delay={index * 0.08} className="h-full">
                  <span className="mb-3 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                    {post.category}
                  </span>
                  <h3 className="mb-3 text-lg font-semibold text-white transition-colors group-hover:text-violet-300">
                    {post.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-white/60">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-white/40">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-violet-400">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Put AI to Work?"
        description="Stop reading about AI—start building. Book a free consultation today."
      />
    </PageLayout>
  );
}
