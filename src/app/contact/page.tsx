import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { GlassCard } from "@/components/shared/glass-card";
import { MultiStepLeadForm } from "@/components/leads/multi-step-lead-form";
import { QuickContactForm } from "@/components/shared/quick-contact-form";
import { CTA } from "@/components/sections/cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { createPageMetadata } from "@/lib/metadata";
import { contactPage } from "@/lib/page-content";
import { siteConfig } from "@/lib/constants";
import { Clock, Mail, MessageSquare, Sparkles } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Tell us about your business and we'll recommend the right AI approach. Request a free consultation today.",
  path: "/contact",
  keywords: ["AI consultation", "contact AI agency", "free AI consultation"],
});

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 24 hours",
  },
  {
    icon: MessageSquare,
    title: "Free Consultation",
    value: "30-minute strategy call",
  },
  {
    icon: Sparkles,
    title: "No Commitment",
    value: "Free scoping & recommendations",
  },
];

export default function ContactPage() {
  return (
    <PageLayout>
      <PageHero
        badge={contactPage.hero.badge}
        title={contactPage.hero.title}
        description={contactPage.hero.description}
      />

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InlineCTA
            title="Ready to automate with AI?"
            description="Complete the form below — takes about 3 minutes. We'll respond within one business day."
            buttonText="Start Below"
            buttonHref="#lead-form"
          />
        </div>
      </section>

      <section className="pb-24" id="lead-form">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="space-y-6 lg:col-span-2">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <GlassCard key={info.title} delay={index * 0.08} hover={false}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/20">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-subtle">
                          {info.title}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-foreground transition-colors hover:text-accent"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                );
              })}

              <GlassCard delay={0.32} hover={false}>
                <QuickContactForm />
              </GlassCard>
            </div>

            <GlassCard className="lg:col-span-3" hover={false}>
              <MultiStepLeadForm />
            </GlassCard>
          </div>
        </div>
      </section>

      <CTA
        title="Prefer to Talk First?"
        description="Schedule a free 30-minute call to discuss your AI goals—no commitment required."
        buttonText="Book Free Consultation"
      />
    </PageLayout>
  );
}
