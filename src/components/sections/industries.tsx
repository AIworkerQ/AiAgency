"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { industries } from "@/lib/constants";

export function Industries() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/[0.03] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Industries"
          title="Industries We Help"
          description="We build AI solutions for businesses across every sector."
        />

        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {industries.map((industry, index) => (
            <motion.span
              key={industry}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              whileHover={{ scale: 1.04, y: -2 }}
              className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/65 backdrop-blur-sm transition-colors hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white sm:px-5 sm:py-2.5"
            >
              {industry}
            </motion.span>
          ))}
        </div>

        <p className="mt-10 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            See industry-specific solutions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}
