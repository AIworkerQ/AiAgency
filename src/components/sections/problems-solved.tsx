"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { metricHighlights, problemsSolved } from "@/lib/constants";

export function ProblemsSolved() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-600/[0.04] via-transparent to-violet-600/[0.04]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Results"
          title="Real Business Problems We Solve"
          description="See how AI employees transform everyday challenges into automated solutions."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {problemsSolved.map((item, index) => (
            <motion.div
              key={item.problem}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl transition-colors hover:border-white/15"
            >
              <div className="grid sm:grid-cols-2">
                <div className="border-b border-white/8 p-5 sm:border-r sm:border-b-0">
                  <p className="mb-1 text-[10px] font-semibold tracking-wider text-red-400/80 uppercase">
                    Problem
                  </p>
                  <p className="text-sm font-medium leading-relaxed text-white/70">
                    {item.problem}
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-gradient-to-br from-violet-600/10 to-blue-600/5 p-5">
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-violet-400 sm:block" />
                  <div>
                    <p className="mb-1 text-[10px] font-semibold tracking-wider text-emerald-400/80 uppercase">
                      Solution
                    </p>
                    <p className="bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-sm font-semibold text-transparent">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-20"
        >
          <h3 className="mb-10 text-center text-2xl font-bold text-white sm:text-3xl">
            Measurable Impact
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {metricHighlights.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur-xl transition-colors hover:border-violet-500/20"
              >
                <p className="text-3xl font-bold text-gradient">{metric.value}</p>
                <p className="mt-2 text-sm font-medium text-white/80">{metric.label}</p>
                <p className="mt-1 text-xs text-white/40">{metric.sub}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-white/35">
            Results depend on the specific workflow and implementation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
