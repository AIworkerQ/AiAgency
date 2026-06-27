"use client";

import { Check } from "lucide-react";
import { budgetOptions, timelineOptions } from "@/lib/lead-types";
import { cn } from "@/lib/utils";

interface OptionCardSelectorProps {
  label: string;
  options: { value: string; label: string; description: string }[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

function OptionCardSelector({
  label,
  options,
  value,
  onChange,
  required,
}: OptionCardSelectorProps) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-white/80">
        {label}
        {required && <span className="text-violet-400"> *</span>}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const selected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cn(
                "relative rounded-xl border p-4 text-left transition-all",
                selected
                  ? "border-violet-500/60 bg-violet-500/10 ring-2 ring-violet-500/30"
                  : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
              )}
            >
              {selected && (
                <span className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600">
                  <Check className="h-3 w-3 text-white" />
                </span>
              )}
              <p className="pr-6 text-sm font-semibold text-white">{option.label}</p>
              <p className="mt-1 text-xs text-white/50">{option.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BudgetSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <OptionCardSelector
      label="What's your estimated budget?"
      options={budgetOptions}
      value={value}
      onChange={onChange}
      required
    />
  );
}

export function TimelineSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <OptionCardSelector
      label="When do you need this live?"
      options={timelineOptions}
      value={value}
      onChange={onChange}
      required
    />
  );
}
