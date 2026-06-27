"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Clock, DollarSign, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { RangeSlider, ResultCard } from "@/components/agency/tool-shell";
import {
  calculateROI,
  defaultROIInputs,
  formatCurrency,
  type ROICalculatorInputs,
} from "@/lib/agency";

export function ROICalculator() {
  const [inputs, setInputs] = useState<ROICalculatorInputs>(defaultROIInputs);

  const results = useMemo(() => calculateROI(inputs), [inputs]);

  function update<K extends keyof ROICalculatorInputs>(
    key: K,
    value: ROICalculatorInputs[K]
  ) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <GlassCard hover={false}>
        <h3 className="mb-6 text-lg font-semibold text-foreground">
          Your Current Situation
        </h3>
        <div className="space-y-8">
          <RangeSlider
            label="Team size affected"
            value={inputs.teamSize}
            min={1}
            max={100}
            unit=" people"
            onChange={(v) => update("teamSize", v)}
          />
          <RangeSlider
            label="Hours per week on repetitive tasks"
            value={inputs.hoursPerWeek}
            min={1}
            max={40}
            unit=" hrs"
            onChange={(v) => update("hoursPerWeek", v)}
          />
          <RangeSlider
            label="Average hourly cost"
            value={inputs.hourlyRate}
            min={15}
            max={150}
            prefix="$"
            unit="/hr"
            onChange={(v) => update("hourlyRate", v)}
          />
          <RangeSlider
            label="Estimated automation potential"
            value={inputs.automationPercent}
            min={10}
            max={90}
            unit="%"
            onChange={(v) => update("automationPercent", v)}
          />
          <RangeSlider
            label="Estimated implementation cost"
            value={inputs.implementationCost}
            min={5000}
            max={100000}
            step={1000}
            prefix="$"
            onChange={(v) => update("implementationCost", v)}
          />
        </div>
      </GlassCard>

      <div className="space-y-6">
        <GlassCard hover={false}>
          <h3 className="mb-6 text-lg font-semibold text-foreground">
            Projected Savings
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <ResultCard
              label="Hours saved / week"
              value={`${results.weeklyHoursSaved}h`}
            />
            <ResultCard
              label="Weekly savings"
              value={formatCurrency(results.weeklyCostSaved)}
            />
            <ResultCard
              label="Monthly savings"
              value={formatCurrency(results.monthlyCostSaved)}
              highlight
            />
            <ResultCard
              label="Annual savings"
              value={formatCurrency(results.annualCostSaved)}
              highlight
            />
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className="mb-4 text-lg font-semibold text-foreground">ROI Analysis</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500/20">
                <Clock className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-muted-subtle">Payback period</p>
                <p className="text-xl font-bold text-foreground">
                  {results.paybackMonths > 0
                    ? `${results.paybackMonths} months`
                    : "—"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/20">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-subtle">3-year ROI</p>
                <p className="text-xl font-bold text-foreground">
                  {results.threeYearROI > 0 ? `${results.threeYearROI}%` : "—"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/20">
                <DollarSign className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-muted-subtle">3-year net savings</p>
                <p className="text-xl font-bold text-foreground">
                  {formatCurrency(
                    results.annualCostSaved * 3 - inputs.implementationCost
                  )}
                </p>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="text-center">
          <p className="mb-4 text-sm text-muted-subtle">
            Estimates based on industry averages. Actual results vary by implementation.
          </p>
          <Link href="/contact">
            <Button variant="gradient">Get a Detailed ROI Analysis</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
