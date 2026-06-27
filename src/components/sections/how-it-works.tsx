"use client";

import Link from "next/link";
import { SectionHeader } from "@/components/shared/section-header";
import { howItWorksSteps } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-violet-600/[0.03] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Process"
          title="How It Works"
          description="From consultation to launch—we make building AI employees simple and fast."
        />

        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute top-12 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent lg:block" />

          {howItWorksSteps.map((step, index) => (
            <div
              key={step.step}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/25 hover:bg-white/[0.04]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold",
                    index === 0
                      ? "bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/20"
                      : "border border-white/10 bg-white/5 text-white/50"
                  )}
                >
                  {step.step}
                </span>
                {index < howItWorksSteps.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-white/20 lg:block" />
                )}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-white/55">{step.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            Start with step 1 — book your free consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}
