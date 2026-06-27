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
      <p className="mb-3 text-sm font-medium text-muted-strong">
        {label}
        {required && <span className="text-primary"> *</span>}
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
                  : "border-border bg-card hover:border-border-strong hover:bg-card-hover"
              )}
            >
              {selected && (
                <span className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600">
                  <Check className="h-3 w-3 text-white" />
                </span>
              )}
              <p className="pr-6 text-sm font-semibold text-foreground">{option.label}</p>
              <p className="mt-1 text-xs text-muted-subtle">{option.description}</p>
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
