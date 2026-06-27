"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { integrations } from "@/lib/constants";

export function Integrations() {
  return (
    <section className="relative border-y border-white/5 bg-white/[0.01] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Integrations"
          title="What Can AI Connect To?"
          description="Your AI connects securely to the tools you already use."
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
          {integrations.map((integration, index) => {
            const Icon = integration.icon;
            return (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                whileHover={{ y: -3 }}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.02] p-5 backdrop-blur-xl transition-colors hover:border-violet-500/25 hover:bg-violet-500/[0.04]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/5 transition-all group-hover:bg-violet-500/15 group-hover:ring-violet-500/20">
                  <Icon className="h-5 w-5 text-white/50 transition-colors group-hover:text-violet-300" />
                </div>
                <span className="text-center text-xs font-medium text-white/60 group-hover:text-white/80">
                  {integration.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
