"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedDashboard } from "@/components/shared/animated-dashboard";
import { heroStats, siteConfig } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-pulse-glow absolute top-0 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-glow-violet blur-[130px]" />
        <div className="absolute top-1/4 right-[-10%] h-[450px] w-[450px] rounded-full bg-glow-blue blur-[110px]" />
        <div className="absolute bottom-0 left-[-5%] h-[350px] w-[350px] rounded-full bg-glow-cyan blur-[90px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="gradient" className="mb-6 gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
                </span>
                AI Agency for Modern Businesses
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              Build{" "}
              <span className="text-gradient">AI Employees</span>
              <br />
              for Your Business
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
            >
              {siteConfig.description}—so your team can focus on what matters.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <Link href="/contact" className="w-full sm:w-auto">
                <Button variant="gradient" size="lg" className="w-full shadow-lg shadow-violet-600/25">
                  Book Free AI Consultation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/solutions" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full">
                  <Play className="h-4 w-4" />
                  View Live Demos
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card px-3 py-3 backdrop-blur-sm sm:px-4"
                >
                  <p className="text-xl font-bold text-foreground sm:text-2xl">{stat.value}</p>
                  <p className="mt-0.5 text-[11px] leading-tight text-muted-subtle sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-subtle"
            >
              {["Free 30-min consultation", "No commitment", "Launch in weeks"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500/80" />
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="animate-float lg:translate-y-2"
          >
            <AnimatedDashboard />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#solutions"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-muted-subtle transition-colors hover:text-muted-subtle"
        aria-label="Scroll to solutions"
      >
        <span className="text-[10px] font-medium tracking-widest uppercase">Explore</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
