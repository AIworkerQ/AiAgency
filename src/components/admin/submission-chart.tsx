"use client";

import type { AnalyticsSummary } from "@/lib/types";
import { StatusBadge } from "@/components/admin/status-badge";

interface SubmissionChartProps {
  data: AnalyticsSummary["weeklySubmissions"];
}

export function SubmissionChart({ data }: SubmissionChartProps) {
  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Submissions This Week
        </h2>
        <p className="mt-1 text-sm text-muted">
          Leads, contacts, and project requests combined
        </p>
      </div>

      <div className="flex h-40 items-end justify-between gap-2 sm:gap-4">
        {data.map((day) => {
          const height = Math.max((day.count / max) * 100, day.count > 0 ? 8 : 0);

          return (
            <div
              key={day.date}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <span className="text-xs font-medium text-foreground">
                {day.count}
              </span>
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-violet-600/80 to-blue-500/60 transition-all"
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-xs text-muted">{day.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface StatusBreakdownProps {
  breakdown: AnalyticsSummary["statusBreakdown"];
}

const sections = [
  { key: "leads" as const, label: "Leads", href: "/admin/leads" },
  {
    key: "contactRequests" as const,
    label: "Contacts",
    href: "/admin/contact-requests",
  },
  {
    key: "projectRequests" as const,
    label: "Projects",
    href: "/admin/project-requests",
  },
];

export function StatusBreakdown({ breakdown }: StatusBreakdownProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Pipeline Status</h2>
      <p className="mt-1 text-sm text-muted">
        Breakdown of request statuses across channels
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {sections.map((section) => {
          const counts = breakdown[section.key];
          const total = Object.values(counts).reduce((a, b) => a + b, 0);

          return (
            <div
              key={section.key}
              className="rounded-xl border border-border bg-foreground/[0.02] p-4"
            >
              <p className="text-sm font-medium text-foreground">
                {section.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-foreground">{total}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(["new", "contacted", "qualified", "closed"] as const).map(
                  (status) =>
                    counts[status] > 0 && (
                      <StatusBadge
                        key={status}
                        status={`${status} (${counts[status]})`}
                      />
                    )
                )}
                {total === 0 && (
                  <span className="text-xs text-muted">No records yet</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
