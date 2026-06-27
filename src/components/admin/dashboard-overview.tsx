"use client";

import { useEffect, useState } from "react";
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
import { StatsCard } from "@/components/admin/stats-card";
import { adminFetch } from "@/lib/admin-fetch";
import type { AnalyticsSummary } from "@/lib/types";

export function DashboardOverview() {
  const [stats, setStats] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<AnalyticsSummary>("/api/analytics")
      .then(setStats)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load analytics")
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-2xl border border-border bg-card"
          />
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <p className="text-muted">
        {error || "Unable to load analytics. Check your database connection."}
      </p>
    );
  }

  const cards = [
    {
      title: "Total Leads",
      value: stats.leads,
      subtitle: `${stats.newLeads} new this week`,
      icon: Users,
      href: "/admin/leads",
    },
    {
      title: "Contact Requests",
      value: stats.contactRequests,
      subtitle: `${stats.newContacts} new this week`,
      icon: Mail,
      href: "/admin/contact-requests",
    },
    {
      title: "Project Requests",
      value: stats.projectRequests,
      subtitle: `${stats.newProjects} new this week`,
      icon: Briefcase,
      href: "/admin/project-requests",
    },
    {
      title: "Uploaded Files",
      value: stats.uploadedFiles,
      icon: FolderOpen,
      href: "/admin/files",
    },
    {
      title: "Blog Posts",
      value: stats.blogPosts,
      icon: BookOpen,
      href: "/admin/blog",
    },
    {
      title: "Case Studies",
      value: stats.caseStudies,
      icon: FileText,
      href: "/admin/case-studies",
    },
    {
      title: "Testimonials",
      value: stats.testimonials,
      icon: Star,
      href: "/admin/testimonials",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.title} href={card.href}>
            <StatsCard
              title={card.title}
              value={card.value}
              subtitle={card.subtitle}
              icon={card.icon}
            />
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        <p className="mt-1 text-sm text-muted">
          Manage your content and incoming requests from the sidebar.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/project-requests"
            className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-violet-500/50 hover:bg-violet-500/10"
          >
            Review Project Requests
          </Link>
          <Link
            href="/admin/blog"
            className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-violet-500/50 hover:bg-violet-500/10"
          >
            Manage Blog Posts
          </Link>
          <Link
            href="/admin/testimonials"
            className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-violet-500/50 hover:bg-violet-500/10"
          >
            Add Testimonial
          </Link>
        </div>
      </div>
    </div>
  );
}
