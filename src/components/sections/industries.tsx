"use client";

import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Scale, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { industriesPage } from "@/lib/page-content";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const featuredNames = [
  "Healthcare",
  "Legal",
  "Finance",
  "E-commerce",
  "Manufacturing",
  "Startups",
];

const featuredIndustries = industriesPage.industries.filter((industry) =>
  featuredNames.includes(industry.name)
);

function IndustryPill({ name, icon: Icon }: { name: string; icon: LucideIcon }) {
  return (
    <div className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 backdrop-blur-sm transition-colors hover:border-violet-500/30 hover:bg-violet-500/[0.08]">
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 ring-1 ring-white/5">
        <Icon className="h-3.5 w-3.5 text-accent" />
      </div>
      <span className="text-sm font-medium text-muted-strong">{name}</span>
    </div>
  );
}

function IndustryMarquee({
  items,
  reverse = false,
}: {
  items: typeof industriesPage.industries;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="marquee-fade relative overflow-hidden">
      <div
        className={cn(
          "flex w-max gap-3",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {doubled.map((industry, index) => (
          <IndustryPill
            key={`${industry.name}-${index}`}
            name={industry.name}
            icon={industry.icon}
          />
        ))}
      </div>
    </div>
  );
}

export function Industries() {
  const marqueeSecondRow = [...industriesPage.industries].reverse();

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/[0.04] to-violet-600/[0.03]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] translate-x-1/4 translate-y-1/4 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Industries"
          title={
            <>
              AI Built for{" "}
              <span className="text-gradient">Every Sector</span>
            </>
          }
          description="Healthcare, legal, finance, and beyond—each solution is tailored to your industry's workflows, compliance needs, and day-to-day challenges."
          className="max-w-3xl"
        />

        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-subtle">
          {[
            { icon: Scale, label: "Compliance-aware builds" },
            { icon: Building2, label: "Sector-specific workflows" },
            { icon: CheckCircle2, label: "Custom for your niche" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-primary/80" />
              {label}
            </span>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {featuredIndustries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <GlassCard key={industry.name} delay={index * 0.06}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 ring-1 ring-white/5">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  {industry.name}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted line-clamp-2">
                  {industry.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {industry.useCases.slice(0, 2).map((useCase) => (
                    <span
                      key={useCase}
                      className="rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-accent/90"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-10 space-y-4">
          <IndustryMarquee items={industriesPage.industries} />
          <IndustryMarquee items={marqueeSecondRow} reverse />
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-violet-500/30 hover:bg-violet-500/10"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            See all industry solutions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
