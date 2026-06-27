"use client";

import { cn } from "@/lib/utils";
import {
  REQUEST_STATUS_OPTIONS,
  type RequestStatus,
} from "@/lib/types";

const statusStyles: Record<RequestStatus, string> = {
  new: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  contacted: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  qualified: "border-violet-500/30 bg-violet-500/10 text-primary",
  closed: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
};

interface StatusSelectProps {
  value: RequestStatus;
  onChange: (status: RequestStatus) => void;
  className?: string;
}

export function StatusSelect({ value, onChange, className }: StatusSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as RequestStatus)}
      className={cn(
        "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium capitalize transition-colors focus:outline-none focus:ring-2 focus:ring-ring",
        statusStyles[value],
        className
      )}
    >
      {REQUEST_STATUS_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
