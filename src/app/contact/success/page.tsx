import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { EmailConfirmation } from "@/components/leads/email-confirmation";
import { CalendlyPlaceholder } from "@/components/leads/calendly-placeholder";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { ArrowRight, CheckCircle2, Home } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Request Submitted",
  description: "Your free AI consultation request has been received. We'll be in touch within 24 hours.",
  path: "/contact/success",
});

interface SuccessPageProps {
  searchParams: Promise<{ name?: string; email?: string; leadId?: string }>;
}

export default async function ContactSuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const name = params.name ?? "there";
  const email = params.email ?? "";
  const leadId = params.leadId;

  return (
    <PageLayout>
      <section className="pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
              <CheckCircle2 className="h-8 w-8 text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
              You&apos;re All Set!
            </h1>
            <p className="mt-4 text-lg text-muted">
              Thanks{name !== "there" ? `, ${name.split(" ")[0]}` : ""}! Your consultation
              request is in our queue. A specialist will reach out within 24 hours.
            </p>
          </div>

          {email && (
            <div className="mb-8">
              <EmailConfirmation name={name} email={email} leadId={leadId} />
            </div>
          )}

          <div className="mb-8">
            <CalendlyPlaceholder />
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/">
              <Button variant="outline">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link href="/case-studies">
              <Button variant="gradient">
                See Client Results
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
