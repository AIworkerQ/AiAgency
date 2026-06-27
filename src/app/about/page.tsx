import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { heroStats, howItWorksSteps } from "@/lib/constants";
import { createPageMetadata } from "@/lib/metadata";
import { aboutPage } from "@/lib/page-content";
import { ArrowRight, Building2, Shield, Sparkles, Target, Zap } from "lucide-react";

const valueIcons = [Building2, Zap, Shield, Target];

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Building practical AI for real businesses. We help companies automate repetitive work and unlock the value of their data.",
  path: "/about",
  keywords: ["AI agency", "about AgentAI", "custom AI company"],
});

export default function AboutPage() {
  return (
    <PageLayout>
      <PageHero
        badge={aboutPage.hero.badge}
        title={
          <>
            Practical AI for{" "}
            <span className="text-gradient">Real Businesses</span>
          </>
        }
        description={aboutPage.hero.description}
      />

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <GlassCard delay={0} className="flex flex-col justify-center">
              <p className="mb-4 text-xs font-semibold tracking-wider text-accent/80 uppercase">
                Our Mission
              </p>
              <div className="space-y-5 text-base leading-relaxed text-foreground/65 sm:text-lg">
                {aboutPage.mission.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </GlassCard>

            <div className="grid grid-cols-2 gap-4">
              {heroStats.map((stat, index) => (
                <GlassCard key={stat.label} delay={index * 0.06} className="p-5 text-center">
                  <p className="text-2xl font-bold text-gradient sm:text-3xl">{stat.value}</p>
                  <p className="mt-1.5 text-xs font-medium text-muted-strong sm:text-sm">
                    {stat.label}
                  </p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="How We Work"
            title={
              <>
                From Problem to{" "}
                <span className="text-gradient">Production</span>
              </>
            }
            description="A straightforward process—no black boxes, no endless discovery phases."
            className="mb-12"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((step, index) => (
              <GlassCard key={step.step} delay={index * 0.07} hover={false} className="p-5">
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-xs font-bold text-white">
                  {step.step}
                </span>
                <h3 className="mb-2 text-sm font-semibold text-foreground">{step.title}</h3>
                <p className="text-xs leading-relaxed text-muted sm:text-sm">
                  {step.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Values"
            title={
              <>
                What We <span className="text-gradient">Stand For</span>
              </>
            }
            description="The principles that guide every AI solution we build."
            className="mb-12"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            {aboutPage.values.map((value, index) => {
              const Icon = valueIcons[index] ?? Building2;
              return (
                <GlassCard key={value.title} delay={index * 0.08}>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 ring-1 ring-white/5">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{value.description}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="Ready to work with us?"
            description="Book a free consultation and meet the team behind your AI solution."
          />
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-violet-500/30 hover:bg-violet-500/10"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            Get in Touch
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CTA />
    </PageLayout>
  );
}
