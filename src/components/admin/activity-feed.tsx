"use client";

import Link from "next/link";
import {
  BookOpen,
  Briefcase,
  FileText,
  FolderOpen,
  Mail,
  Star,
  Users,
} from "lucide-react";
import { formatDate } from "@/components/admin/data-table";
import { StatusBadge, PublishedBadge } from "@/components/admin/status-badge";
import type { ActivityItem } from "@/lib/types";

const typeConfig: Record<
  ActivityItem["type"],
  { icon: typeof Users; label: string }
> = {
  lead: { icon: Users, label: "Lead" },
  contact: { icon: Mail, label: "Contact" },
  project: { icon: Briefcase, label: "Project" },
  blog: { icon: BookOpen, label: "Blog" },
  "case-study": { icon: FileText, label: "Case Study" },
  testimonial: { icon: Star, label: "Testimonial" },
  file: { icon: FolderOpen, label: "File" },
};

interface ActivityFeedProps {
  items: ActivityItem[];
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
      <p className="mt-1 text-sm text-muted">Latest updates across your admin</p>

      {items.length === 0 ? (
        <p className="mt-6 text-sm text-muted">No activity yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-border">
          {items.map((item) => {
            const config = typeConfig[item.type];
            const Icon = config.icon;

            return (
              <li key={`${item.type}-${item.id}`}>
                <Link
                  href={item.href}
                  className="flex items-start gap-3 py-3 transition-colors hover:bg-foreground/[0.02] -mx-2 px-2 rounded-xl"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15">
                    <Icon className="size-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <span className="shrink-0 text-xs text-muted">
                        {config.label}
                      </span>
                    </div>
                    {item.subtitle && (
                      <p className="truncate text-xs text-muted">{item.subtitle}</p>
                    )}
                    <p className="mt-1 text-xs text-muted-subtle">
                      {formatDate(item.createdAt)}
                    </p>
                  </div>
                  {item.status && (
                    <div className="shrink-0">
                      {item.status === "published" || item.status === "draft" ? (
                        <PublishedBadge published={item.status === "published"} />
                      ) : (
                        <StatusBadge status={item.status} />
                      )}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
