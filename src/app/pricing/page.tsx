import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { pricingPage } from "@/lib/page-content";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Pricing",
  description:
    "Transparent AI development pricing starting at $2,500. Starter, Growth, and Enterprise plans for every business size.",
  path: "/pricing",
  keywords: ["AI pricing", "AI development cost", "AI agency pricing"],
});

export default function PricingPage() {
  return (
    <PageLayout>
      <PageHero
        badge={pricingPage.hero.badge}
        title={pricingPage.hero.title}
        description={pricingPage.hero.description}
      />

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="Need a custom quote?"
            description="Every project is different. Book a free consultation for pricing scoped to your needs."
            buttonText="Get Custom Quote"
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {pricingPage.plans.map((plan, index) => (
              <GlassCard
                key={plan.name}
                delay={index * 0.1}
                hover={!plan.highlighted}
                className={cn(
                  "relative flex flex-col",
                  plan.highlighted &&
                    "border-violet-500/40 bg-gradient-to-b from-violet-600/10 to-transparent ring-1 ring-violet-500/20"
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-white/50">{plan.period}</span>
                  )}
                </div>
                <p className="mt-3 text-sm text-white/60">{plan.description}</p>

                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-white/70"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="mt-8 block">
                  <Button
                    variant={plan.highlighted ? "gradient" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </GlassCard>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-white/40">
            {pricingPage.note}
          </p>
        </div>
      </section>

      <CTA
        title="Get a Custom Quote"
        description="Every business is unique. Book a free consultation for pricing tailored to your needs."
        buttonText="Request Free Consultation"
      />
    </PageLayout>
  );
}
