import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { TestimonialsSection } from "@/components/agency/testimonials-section";
import { createPageMetadata } from "@/lib/metadata";
import { agencyTools, toolsPageContent } from "@/lib/agency";

export const metadata = createPageMetadata({
  title: "AI Agency Tools",
  description:
    "Interactive AI toolkit — solution finder, ROI calculator, chat demo, workflow visualizer, proposal generator, readiness assessment, and client portal.",
  path: "/tools",
  keywords: [
    "AI solution finder",
    "AI ROI calculator",
    "AI readiness assessment",
    "AI proposal generator",
  ],
});

export default function ToolsPage() {
  return (
    <PageLayout>
      <PageHero
        badge={toolsPageContent.hero.badge}
        title={toolsPageContent.hero.title}
        description={toolsPageContent.hero.description}
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {agencyTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.slug} href={`/tools/${tool.slug}`}>
                  <GlassCard delay={index * 0.05} className="h-full">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20">
                        <Icon className="h-5 w-5 text-violet-300" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/50">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-white">
                      {tool.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-white/60">
                      {tool.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-violet-400 transition-colors group-hover:text-violet-300">
                      Open Tool
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      <CTA
        title="Ready to Build Your AI Solution?"
        description="Use our tools to explore what's possible, then book a free consultation to make it real."
      />
    </PageLayout>
  );
}
