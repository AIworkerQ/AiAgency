import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { createPageMetadata } from "@/lib/metadata";
import { solutionsPage } from "@/lib/page-content";
import { Check } from "lucide-react";

export const metadata = createPageMetadata({
  title: "AI Solutions",
  description:
    "Problem-solution AI packages for customer support, sales, document intelligence, knowledge management, and workflow automation.",
  path: "/solutions",
  keywords: ["customer support AI", "sales AI", "document intelligence", "workflow automation"],
});

export default function SolutionsPage() {
  return (
    <PageLayout>
      <PageHero
        badge={solutionsPage.hero.badge}
        title={solutionsPage.hero.title}
        description={solutionsPage.hero.description}
      />

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="See a solution that matches your problem?"
            description="Tell us your use case — we'll scope a custom AI package in a free strategy call."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {solutionsPage.solutions.map((item, index) => (
              <div key={item.id} id={item.id}>
                <GlassCard delay={index * 0.08}>
                  <h3 className="mb-6 text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <div className="grid gap-6 md:grid-cols-3">
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                        Problem
                      </p>
                      <p className="text-white/80">{item.problem}</p>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-400">
                        Solution
                      </p>
                      <p className="text-white/80">{item.solution}</p>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-green-400">
                        Benefits
                      </p>
                      <ul className="space-y-2">
                        {item.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-center gap-2 text-white/80"
                          >
                            <Check className="h-4 w-4 shrink-0 text-green-400" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Find the Right AI Solution"
        description="Tell us your biggest business challenge and we'll design the perfect AI employee for you."
      />
    </PageLayout>
  );
}
