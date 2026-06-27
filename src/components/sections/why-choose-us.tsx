"use client";

import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { whyChooseUs } from "@/lib/constants";

export function WhyChooseUs() {
  return (
    <section className="relative border-y border-white/5 bg-white/[0.01] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Why Us"
          title="Why Choose Us?"
          description="We build practical AI that delivers measurable business outcomes—not just impressive demos."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {whyChooseUs.map((item, index) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} delay={index * 0.07}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 ring-1 ring-white/5">
                  <Icon className="h-5 w-5 text-violet-300" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/55">{item.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
