import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { pricingPage } from "@/lib/page-content";
import { Check, CheckCircle2, Shield, Sparkles, Zap } from "lucide-react";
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
        title={
          <>
            Simple, <span className="text-gradient">Transparent</span> Pricing
          </>
        }
        description={pricingPage.hero.description}
      />

      <section className="pb-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 text-sm text-muted-subtle sm:px-6 lg:px-8">
          {[
            { icon: CheckCircle2, label: "Free consultation included" },
            { icon: Shield, label: "No hidden fees" },
            { icon: Zap, label: "Scoped to your needs" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-primary/80" />
              {label}
            </span>
          ))}
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
            {pricingPage.plans.map((plan, index) => (
              <GlassCard
                key={plan.name}
                delay={index * 0.1}
                hover={!plan.highlighted}
                className={cn(
                  "relative flex flex-col",
                  plan.highlighted &&
                    "z-10 border-violet-500/40 bg-gradient-to-b from-violet-600/15 to-transparent ring-1 ring-violet-500/25 lg:-my-4 lg:py-2"
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-1 text-xs font-semibold text-white shadow-lg shadow-violet-600/25">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className={cn(
                      "font-bold text-foreground",
                      plan.price === "Custom" ? "text-3xl" : "text-4xl"
                    )}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-muted-subtle">{plan.period}</span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {plan.description}
                </p>

                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted-strong"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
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
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-6 backdrop-blur-xl sm:p-8">
            <SectionHeader
              badge="Included"
              title="Every Plan Includes"
              description="Regardless of tier, you get the fundamentals needed for a successful AI launch."
              className="mb-8"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pricingPage.includes.map((item, index) => (
                <GlassCard key={item} delay={index * 0.05} hover={false} className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 ring-1 ring-violet-500/20">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-muted-strong">{item}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-subtle">
              {pricingPage.note}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="Need a custom quote?"
            description="Every project is different. Book a free consultation for pricing scoped to your needs."
            buttonText="Get Custom Quote"
          />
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
