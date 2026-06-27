import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { CTA } from "@/components/sections/cta";
import { createPageMetadata } from "@/lib/metadata";
import { privacyPage } from "@/lib/page-content";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "AgentAI privacy policy. Learn how we collect, use, and protect your personal and business information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageLayout>
      <PageHero
        badge={privacyPage.hero.badge}
        title={privacyPage.hero.title}
        description={privacyPage.hero.description}
        align="left"
      />

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {privacyPage.sections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-3 text-xl font-semibold text-foreground">
                  {section.title}
                </h2>
                <p className="leading-relaxed text-muted">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Questions About Privacy?"
        description="Contact us anytime at hello@agentai.com—we're happy to help."
        buttonText="Contact Us"
      />
    </PageLayout>
  );
}
