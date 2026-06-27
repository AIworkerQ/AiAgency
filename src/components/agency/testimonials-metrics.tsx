"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { successMetrics } from "@/lib/agency";
import type { TestimonialDisplay } from "@/lib/content";

interface TestimonialsMetricsProps {
  showHeader?: boolean;
  testimonials: TestimonialDisplay[];
}

export function TestimonialsMetrics({
  showHeader = true,
  testimonials,
}: TestimonialsMetricsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (testimonials.length === 0) return null;

  function goNext() {
    setActiveIndex((i) => (i + 1) % testimonials.length);
  }

  function goPrev() {
    setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  const current = testimonials[activeIndex];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            badge="Client Success"
            title="Trusted by Growing Businesses"
            description="Real results from companies that deployed AI with AgentAI."
          />
        )}

        <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {successMetrics.map((metric, index) => (
            <GlassCard key={metric.label} delay={index * 0.05} className="text-center">
              <p className="text-2xl font-bold text-foreground sm:text-3xl">{metric.value}</p>
              <p className="mt-1 text-xs font-semibold text-accent">{metric.label}</p>
              <p className="mt-1 hidden text-xs text-muted-subtle sm:block">
                {metric.description}
              </p>
            </GlassCard>
          ))}
        </div>

        <GlassCard hover={false} className="relative mx-auto max-w-3xl">
          <Quote className="absolute top-6 left-6 h-8 w-8 text-violet-500/20" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="px-8 py-4 text-center sm:px-12"
            >
              <blockquote className="mb-6 text-lg leading-relaxed text-muted-strong italic sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-blue-500/30 text-sm font-bold text-white">
                  {current.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground">{current.author}</p>
                  <p className="text-sm text-muted-subtle">
                    {current.role}
                    {current.role && current.company ? ", " : ""}
                    {current.company}
                  </p>
                </div>
                {current.metric && (
                  <div className="ml-auto hidden rounded-xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-center sm:block">
                    <p className="text-xl font-bold text-accent">
                      {current.metric}
                    </p>
                    <p className="text-xs text-muted-subtle">{current.metricLabel}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === activeIndex
                      ? "w-6 bg-violet-500"
                      : "w-2 bg-card-hover hover:bg-card-hover"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
