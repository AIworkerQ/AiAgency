import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { createPageMetadata } from "@/lib/metadata";
import { solutionsPage } from "@/lib/page-content";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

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
        title={
          <>
            AI Solutions for{" "}
            <span className="text-gradient">Real Problems</span>
          </>
        }
        description={solutionsPage.hero.description}
      />

      <section className="pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {solutionsPage.solutions.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted backdrop-blur-sm transition-colors hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-foreground"
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Packages"
            title={
              <>
                Pick Your <span className="text-gradient">Starting Point</span>
              </>
            }
            description="Each package solves a specific business problem—with clear outcomes, not vague AI promises."
            className="mb-12"
          />

          <div className="space-y-6">
            {solutionsPage.solutions.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.id} id={item.id} className="scroll-mt-28">
                  <GlassCard delay={index * 0.06} className="p-0">
                    <div className="border-b border-border p-6 sm:p-8">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 ring-1 ring-white/5">
                            <Icon className="h-6 w-6 text-accent" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-sm text-muted-subtle">
                              Problem-first AI package
                            </p>
                          </div>
                        </div>
                        <Link
                          href="/contact"
                          className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-violet-500/30 hover:bg-violet-500/10"
                        >
                          Get this solution
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>

                    <div className="grid gap-0 md:grid-cols-3">
                      <div className="border-b border-border p-6 md:border-r md:border-b-0">
                        <p className="mb-3 text-[10px] font-semibold tracking-wider text-red-400/90 uppercase">
                          Problem
                        </p>
                        <p className="text-sm leading-relaxed text-muted-strong">{item.problem}</p>
                      </div>
                      <div className="border-b border-border bg-gradient-to-br from-violet-600/[0.06] to-transparent p-6 md:border-r md:border-b-0">
                        <p className="mb-3 text-[10px] font-semibold tracking-wider text-primary/90 uppercase">
                          Solution
                        </p>
                        <p className="text-sm leading-relaxed text-muted-strong">{item.solution}</p>
                      </div>
                      <div className="p-6">
                        <p className="mb-3 text-[10px] font-semibold tracking-wider text-emerald-400/90 uppercase">
                          Benefits
                        </p>
                        <ul className="space-y-2.5">
                          {item.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-center gap-2 text-sm text-foreground/75"
                            >
                              <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <Link
            href="/tools"
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-violet-500/30 hover:bg-violet-500/10"
            )}
          >
            <Sparkles className="h-4 w-4 text-primary" />
            Try our interactive AI demos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="See a solution that matches your problem?"
            description="Tell us your use case — we'll scope a custom AI package in a free strategy call."
          />
        </div>
      </section>

      <CTA
        title="Find the Right AI Solution"
        description="Tell us your biggest business challenge and we'll design the perfect AI employee for you."
      />
    </PageLayout>
  );
}
