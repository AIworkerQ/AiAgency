import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { createPageMetadata } from "@/lib/metadata";
import { industriesPage } from "@/lib/page-content";
import { Check } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Industries",
  description:
    "AI solutions for healthcare, legal, education, manufacturing, finance, e-commerce, logistics, and more.",
  path: "/industries",
  keywords: ["healthcare AI", "legal AI", "manufacturing automation", "industry AI"],
});

export default function IndustriesPage() {
  return (
    <PageLayout>
      <PageHero
        badge={industriesPage.hero.badge}
        title={industriesPage.hero.title}
        description={industriesPage.hero.description}
      />

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="AI built for your industry"
            description="Get a free consultation tailored to your sector's compliance and workflow needs."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industriesPage.industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <GlassCard key={industry.name} delay={index * 0.06}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20">
                    <Icon className="h-6 w-6 text-violet-300" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {industry.name}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-white/60">
                    {industry.description}
                  </p>
                  <ul className="space-y-2">
                    {industry.useCases.map((useCase) => (
                      <li
                        key={useCase}
                        className="flex items-center gap-2 text-sm text-white/70"
                      >
                        <Check className="h-4 w-4 shrink-0 text-violet-400" />
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <CTA
        title="AI for Your Industry"
        description="Every industry has unique challenges. Let's build an AI solution tailored to yours."
      />
    </PageLayout>
  );
}
