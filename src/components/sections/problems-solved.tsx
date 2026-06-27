"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock,
  FileSearch,
  Headphones,
  Mail,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { metricHighlights, problemsSolved } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const problemMeta: { problemIcon: LucideIcon; solutionIcon: LucideIcon }[] = [
  { problemIcon: Headphones, solutionIcon: Bot },
  { problemIcon: FileSearch, solutionIcon: Search },
  { problemIcon: Mail, solutionIcon: TrendingUp },
  { problemIcon: Clock, solutionIcon: Zap },
  { problemIcon: Workflow, solutionIcon: Sparkles },
];

function ProblemSolutionCard({
  problem,
  solution,
  problemIcon: ProblemIcon,
  solutionIcon: SolutionIcon,
  delay,
}: {
  problem: string;
  solution: string;
  problemIcon: LucideIcon;
  solutionIcon: LucideIcon;
  delay: number;
}) {
  return (
    <GlassCard delay={delay} className="p-0">
      <div className="p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 ring-1 ring-red-500/20">
            <ProblemIcon className="h-4 w-4 text-red-400" />
          </div>
          <div>
            <p className="mb-1.5 text-[10px] font-semibold tracking-wider text-red-400/90 uppercase">
              Problem
            </p>
            <p className="text-sm leading-relaxed text-muted-strong">{problem}</p>
          </div>
        </div>

        <div className="my-4 flex items-center gap-3 px-1">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-500/25 bg-violet-500/10">
            <ArrowDown className="h-3.5 w-3.5 text-primary" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-emerald-500/15 bg-gradient-to-br from-violet-600/10 to-emerald-600/5 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 ring-1 ring-emerald-500/20">
            <SolutionIcon className="h-4 w-4 text-emerald-400" />
          </div>
          <div>
            <p className="mb-1.5 text-[10px] font-semibold tracking-wider text-emerald-400/90 uppercase">
              Solution
            </p>
            <p className="bg-gradient-to-r from-violet-300 to-emerald-300 bg-clip-text text-sm font-semibold text-transparent">
              {solution}
            </p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export function ProblemsSolved() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-600/[0.04] via-transparent to-violet-600/[0.04]" />
      <div className="pointer-events-none absolute top-1/3 left-0 h-[360px] w-[360px] -translate-x-1/3 rounded-full bg-violet-600/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Results"
          title={
            <>
              Real Problems,{" "}
              <span className="text-gradient">Real Results</span>
            </>
          }
          description="Everyday bottlenecks—slow support, lost documents, repetitive outreach—turned into automated workflows that run around the clock."
          className="max-w-3xl"
        />

        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-subtle">
          {[
            { icon: Target, label: "Outcome-focused builds" },
            { icon: BarChart3, label: "Measurable impact" },
            { icon: CheckCircle2, label: "Production-ready from day one" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-primary/80" />
              {label}
            </span>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {problemsSolved.map((item, index) => {
            const icons = problemMeta[index];
            return (
              <ProblemSolutionCard
                key={item.problem}
                problem={item.problem}
                solution={item.solution}
                problemIcon={icons.problemIcon}
                solutionIcon={icons.solutionIcon}
                delay={index * 0.07}
              />
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-border bg-card p-6 backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-semibold tracking-wider text-accent/80 uppercase">
              Measurable Impact
            </p>
            <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
              Numbers that matter
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {metricHighlights.map((metric, index) => (
              <GlassCard
                key={metric.label}
                delay={index * 0.05}
                hover={false}
                className={cn(
                  "p-5 text-center",
                  index === 0 && "border-violet-500/20 bg-violet-500/[0.04]"
                )}
              >
                <p className="text-3xl font-bold text-gradient sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-medium text-muted-strong">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-muted-subtle">{metric.sub}</p>
              </GlassCard>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-foreground/35">
            Results depend on the specific workflow and implementation.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-violet-500/30 hover:bg-violet-500/10"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            See real client results
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
