import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { aboutPage } from "@/lib/page-content";
import { Building2, Shield, Target, Zap } from "lucide-react";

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
        title={aboutPage.hero.title}
        description={aboutPage.hero.description}
      />

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="Ready to work with us?"
            description="Book a free consultation and meet the team behind your AI solution."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 text-lg leading-relaxed text-white/60">
            {aboutPage.mission.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Values"
            title="What We Stand For"
            description="The principles that guide every AI solution we build."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {aboutPage.values.map((value, index) => {
              const Icon = valueIcons[index] ?? Building2;
              return (
                <GlassCard key={value.title} delay={index * 0.08}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20">
                    <Icon className="h-6 w-6 text-violet-300" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {value.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Link href="/contact">
            <Button variant="gradient" size="lg">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

      <CTA />
    </PageLayout>
  );
}
