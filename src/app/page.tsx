import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingCTA } from "@/components/shared/floating-cta";
import { InlineCTA } from "@/components/shared/inline-cta";
import { Hero } from "@/components/sections/hero";
import { TrustedCompanies } from "@/components/sections/trusted-companies";
import { AIEmployees } from "@/components/sections/ai-employees";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Integrations } from "@/components/sections/integrations";
import { Industries } from "@/components/sections/industries";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProblemsSolved } from "@/components/sections/problems-solved";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <TrustedCompanies />
        <AIEmployees />
        <HowItWorks />

        <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <InlineCTA
            title="Ready to see this in your business?"
            description="Book a free 30-minute call — we'll map the highest-impact AI workflow for your team."
            buttonText="Book Free Consultation"
          />
        </div>

        <Integrations />
        <Industries />
        <WhyChooseUs />
        <ProblemsSolved />
        <CTA />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
