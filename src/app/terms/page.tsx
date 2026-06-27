import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { CTA } from "@/components/sections/cta";
import { createPageMetadata } from "@/lib/metadata";
import { termsPage } from "@/lib/page-content";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "AgentAI terms of service. Read our terms governing the use of our website and AI development services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PageLayout>
      <PageHero
        badge={termsPage.hero.badge}
        title={termsPage.hero.title}
        description={termsPage.hero.description}
        align="left"
      />

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {termsPage.sections.map((section) => (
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
        title="Ready to Get Started?"
        description="Review our terms, then book a free consultation to discuss your AI project."
      />
    </PageLayout>
  );
}
