"use client";

import { Bot, CheckCircle2, Link2, Shield } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { integrations } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

function IntegrationPill({ name, icon: Icon }: { name: string; icon: LucideIcon }) {
  return (
    <div className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 backdrop-blur-sm transition-colors hover:border-violet-500/30 hover:bg-violet-500/[0.08]">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 ring-1 ring-white/5">
        <Icon className="h-4 w-4 text-accent" />
      </div>
      <span className="text-sm font-medium text-muted-strong">{name}</span>
    </div>
  );
}

function IntegrationMarquee({
  items,
  reverse = false,
  className,
}: {
  items: typeof integrations;
  reverse?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div className={cn("marquee-fade relative overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max gap-3",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {doubled.map((integration, index) => (
          <IntegrationPill
            key={`${integration.name}-${index}`}
            name={integration.name}
            icon={integration.icon}
          />
        ))}
      </div>
    </div>
  );
}

export function Integrations() {
  const secondRow = [...integrations].reverse();

  return (
    <section className="relative overflow-hidden border-y border-border bg-background py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-600/[0.04] via-transparent to-violet-600/[0.04]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Integrations"
          title={
            <>
              Plugs Into{" "}
              <span className="text-gradient">Your Existing Stack</span>
            </>
          }
          description="CRM, email, documents, databases—your AI employees connect securely to the tools your team already relies on."
          className="max-w-3xl"
        />

        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-subtle">
          {[
            { icon: Link2, label: "OAuth & API ready" },
            { icon: Shield, label: "Secure, read-only access" },
            { icon: CheckCircle2, label: "Custom connectors available" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-primary/80" />
              {label}
            </span>
          ))}
        </div>

        <div className="relative mb-10 flex justify-center">
          <div className="relative z-10 flex items-center gap-3 rounded-2xl border border-violet-500/25 bg-violet-500/10 px-5 py-3 shadow-lg shadow-violet-600/10 backdrop-blur-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-md shadow-violet-600/25">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Your AI Agent</p>
              <p className="text-xs text-muted-subtle">Connected to everything below</p>
            </div>
          </div>

          <div className="pointer-events-none absolute top-full left-1/2 h-8 w-px -translate-x-1/2 bg-gradient-to-b from-violet-500/40 to-transparent" />
        </div>

        <div className="space-y-4">
          <IntegrationMarquee items={integrations} />
          <IntegrationMarquee items={secondRow} reverse />
        </div>

        <p className="mt-10 text-center text-sm text-muted-subtle">
          Don&apos;t see your tool?{" "}
          <span className="text-muted">
            We integrate via API, webhooks, and custom connectors.
          </span>
        </p>
      </div>
    </section>
  );
}
