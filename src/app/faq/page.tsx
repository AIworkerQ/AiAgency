import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/shared/page-hero";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { CTA } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/metadata";
import { faqPage } from "@/lib/page-content";
import { faqPageSchema } from "@/lib/seo/structured-data";

export const metadata = createPageMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about AI employees, pricing, security, deployment timelines, and getting started.",
  path: "/faq",
  keywords: ["AI FAQ", "AI employee questions", "AI pricing FAQ"],
});

export default function FAQPage() {
  return (
    <PageLayout>
      <JsonLd data={faqPageSchema(faqPage.faqs)} />
      <PageHero
        badge={faqPage.hero.badge}
        title={faqPage.hero.title}
        description={faqPage.hero.description}
      />

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={faqPage.faqs} />
        </div>
      </section>

      <CTA
        title="Still Have Questions?"
        description="Book a free consultation and we'll answer everything—plus recommend the right AI approach for your business."
        buttonText="Talk to an Expert"
      />
    </PageLayout>
  );
}
