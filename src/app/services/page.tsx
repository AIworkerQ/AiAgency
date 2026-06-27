import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { createPageMetadata } from "@/lib/metadata";
import { servicesPage } from "@/lib/page-content";
import { Check } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Custom AI development services including chatbots, document intelligence, email automation, sales automation, and AI consulting.",
  path: "/services",
  keywords: ["AI development", "AI chatbots", "workflow automation", "AI consulting"],
});

export default function ServicesPage() {
  return (
    <PageLayout>
      <PageHero
        badge={servicesPage.hero.badge}
        title={servicesPage.hero.title}
        description={servicesPage.hero.description}
      />

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="Not sure which service fits?"
            description="Book a free consultation — we'll map the right AI solution to your goals."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesPage.services.map((service, index) => {
              const Icon = service.icon;
              return (
                <GlassCard key={service.title} delay={index * 0.08}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20">
                    <Icon className="h-6 w-6 text-violet-300" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-white/60">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-white/70"
                      >
                        <Check className="h-4 w-4 shrink-0 text-violet-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Not Sure Where to Start?"
            title="AI Consulting"
            description="We'll help you identify the highest-impact AI opportunities for your business—in a free 30-minute session."
          />
        </div>
      </section>

      <CTA
        title="Ready to Automate Your Business?"
        description="Book a free consultation and we'll recommend the right AI services for your goals."
      />
    </PageLayout>
  );
}
