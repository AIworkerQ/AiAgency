import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { createPageMetadata } from "@/lib/metadata";
import { caseStudiesPage } from "@/lib/page-content";
import { getPublishedCaseStudies } from "@/lib/content";
import { ArrowRight, Check } from "lucide-react";

export const revalidate = 60;

export const metadata = createPageMetadata({
  title: "Case Studies",
  description:
    "Real results from businesses using AI employees—70% fewer support tickets, 3x more meetings, and instant document search.",
  path: "/case-studies",
  keywords: ["AI case studies", "AI ROI", "business automation results"],
});

export default async function CaseStudiesPage() {
  const studies = await getPublishedCaseStudies();

  return (
    <PageLayout>
      <PageHero
        badge={caseStudiesPage.hero.badge}
        title={caseStudiesPage.hero.title}
        description={caseStudiesPage.hero.description}
      />

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="Want results like these for your business?"
            description="Book a free consultation and we'll show you what's possible with AI."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {studies.map((study, index) => (
              <GlassCard key={study.company} delay={index * 0.08}>
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <span className="mb-2 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-accent">
                      {study.industry}
                    </span>
                    <h3 className="text-xl font-bold text-foreground">
                      {study.company}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary">
                      {study.metric}
                    </p>
                    <p className="text-xs text-muted-subtle">{study.metricLabel}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-400">
                      Challenge
                    </p>
                    <p className="text-sm text-muted-strong">{study.challenge}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">
                      Solution
                    </p>
                    <p className="text-sm text-muted-strong">{study.solution}</p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-green-400">
                      Results
                    </p>
                    <ul className="space-y-2">
                      {study.results.map((result) => (
                        <li
                          key={result}
                          className="flex items-center gap-2 text-sm text-muted-strong"
                        >
                          <Check className="h-4 w-4 shrink-0 text-green-400" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1 text-sm font-medium text-primary">
                  Read full story
                  <ArrowRight className="h-4 w-4" />
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Want Results Like These?"
        description="Book a free consultation and we'll show you what's possible for your business."
      />
    </PageLayout>
  );
}
