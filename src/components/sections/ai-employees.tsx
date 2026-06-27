"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { aiEmployees } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function AIEmployees() {
  const [featured, ...rest] = aiEmployees;

  return (
    <section id="solutions" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-600/[0.04] via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="What We Build"
          title={
            <>
              Deploy <span className="text-gradient">AI Employees</span>
              <br className="hidden sm:block" />
              {" "}That Work for You
            </>
          }
          description="Support, sales, knowledge, and more—each agent learns your business, plugs into the tools you already use, and handles real work around the clock."
          className="max-w-4xl"
        />

        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-subtle">
          {[
            "Trained on your data",
            "Integrated with your stack",
            "Live in weeks, not months",
          ].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500/80" />
              {item}
            </span>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {featured && (
            <GlassCard
              delay={0}
              className="group relative sm:col-span-2"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-violet-600/20 blur-3xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="flex h-full flex-col">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div
                    className={cn(
                      "inline-flex rounded-xl bg-gradient-to-br p-3.5",
                      featured.gradient
                    )}
                  >
                    <featured.icon className="h-7 w-7 text-foreground" />
                  </div>
                  <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-accent">
                    Most Popular
                  </span>
                </div>
                <h3 className="mb-3 text-2xl font-bold text-foreground">{featured.title}</h3>
                <p className="mb-6 max-w-lg flex-1 text-base leading-relaxed text-muted">
                  {featured.description}
                </p>
                <Link
                  href="/solutions#support"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-violet-500/30 hover:bg-violet-500/10"
                >
                  Explore solution
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </GlassCard>
          )}

          {rest.map((employee, index) => {
            const Icon = employee.icon;
            return (
              <GlassCard key={employee.title} delay={(index + 1) * 0.07}>
                <div
                  className={cn(
                    "mb-4 inline-flex rounded-xl bg-gradient-to-br p-3",
                    employee.gradient
                  )}
                >
                  <Icon className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground">{employee.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted line-clamp-3">
                  {employee.description}
                </p>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-accent"
                >
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-subtle transition-colors hover:text-foreground"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            Not sure which fits? Get a free recommendation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
