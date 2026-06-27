"use client";

import { motion } from "framer-motion";
import { trustedCompanies } from "@/lib/constants";

export function TrustedCompanies() {
  return (
    <section className="relative border-y border-border bg-background py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 text-center text-xs font-semibold tracking-[0.2em] text-foreground/35 uppercase"
        >
          Trusted by innovative companies
        </motion.p>

        <div className="marquee-fade relative overflow-hidden">
          <div className="flex animate-marquee gap-16 whitespace-nowrap">
            {[...trustedCompanies, ...trustedCompanies].map((company, i) => (
              <span
                key={`${company}-${i}`}
                className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-foreground/15 transition-colors hover:text-foreground/35 sm:text-xl"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500/40" />
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
