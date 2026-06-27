"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { cn } from "@/lib/utils";

interface ToolPageShellProps {
  badge: string;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}

export function ToolPageShell({
  badge,
  title,
  description,
  children,
  className,
}: ToolPageShellProps) {
  return (
    <>
      <PageHero badge={badge} title={title} description={description} />
      <section className={cn("pb-24", className)}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/tools"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-subtle transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to AI Tools
          </Link>
          {children}
        </div>
      </section>
    </>
  );
}

interface StepProgressProps {
  current: number;
  total: number;
  labels?: string[];
}

export function StepProgress({ current, total, labels }: StepProgressProps) {
  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center justify-between text-xs text-muted-subtle">
        <span>
          Step {current} of {total}
        </span>
        {labels && labels[current - 1] && (
          <span className="text-accent">{labels[current - 1]}</span>
        )}
      </div>
      <div className="flex gap-2">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors duration-300",
              i < current
                ? "bg-gradient-to-r from-violet-500 to-blue-500"
                : "bg-card-hover"
            )}
          />
        ))}
      </div>
    </div>
  );
}

interface RangeSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  prefix?: string;
  onChange: (value: number) => void;
}

export function RangeSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  prefix = "",
  onChange,
}: RangeSliderProps) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="text-sm font-medium text-muted-strong">{label}</label>
        <span className="rounded-lg bg-violet-500/10 px-3 py-1 text-sm font-semibold text-accent">
          {prefix}
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-card-hover accent-violet-500 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-violet-500/30"
      />
      <div className="mt-1 flex justify-between text-xs text-muted-subtle">
        <span>
          {prefix}
          {min}
          {unit}
        </span>
        <span>
          {prefix}
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}

interface ResultCardProps {
  label: string;
  value: string;
  highlight?: boolean;
  delay?: number;
}

export function ResultCard({ label, value, highlight }: ResultCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-4 text-center",
        highlight
          ? "border-violet-500/40 bg-violet-500/10"
          : "border-border bg-card"
      )}
    >
      <p className="text-2xl font-bold text-foreground sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted-subtle">{label}</p>
    </div>
  );
}
