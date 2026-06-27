"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookOpen,
  Briefcase,
  FileText,
  FolderOpen,
  Mail,
  Star,
  Users,
} from "lucide-react";
import { StatsCard } from "@/components/admin/stats-card";
import { ActivityFeed } from "@/components/admin/activity-feed";
import {
  StatusBreakdown,
  SubmissionChart,
} from "@/components/admin/submission-chart";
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
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-64 animate-pulse rounded-2xl border border-border bg-card" />
          <div className="h-64 animate-pulse rounded-2xl border border-border bg-card" />
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
        <AlertCircle className="size-5 shrink-0 text-red-400" />
        <p className="text-sm text-red-400">
          {error || "Unable to load analytics. Check your database connection."}
        </p>
      </div>
    );
  }

  const pendingCount =
    stats.statusBreakdown.leads.new +
    stats.statusBreakdown.contactRequests.new +
    stats.statusBreakdown.projectRequests.new;

  const primaryCards = [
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
      title: "Needs Attention",
      value: pendingCount,
      subtitle: "New unhandled requests",
      icon: AlertCircle,
      href: "/admin/leads",
    },
  ];

  const contentCards = [
    {
      title: "Blog Posts",
      value: stats.blogPosts,
      subtitle: `${stats.publishedBlogPosts} published`,
      icon: BookOpen,
      href: "/admin/blog",
    },
    {
      title: "Case Studies",
      value: stats.caseStudies,
      subtitle: `${stats.publishedCaseStudies} published`,
      icon: FileText,
      href: "/admin/case-studies",
    },
    {
      title: "Testimonials",
      value: stats.testimonials,
      subtitle: `${stats.publishedTestimonials} published`,
      icon: Star,
      href: "/admin/testimonials",
    },
    {
      title: "Uploaded Files",
      value: stats.uploadedFiles,
      icon: FolderOpen,
      href: "/admin/files",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted">
          Incoming Requests
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {primaryCards.map((card) => (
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
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SubmissionChart data={stats.weeklySubmissions} />
        <ActivityFeed items={stats.recentActivity} />
      </div>

      <StatusBreakdown breakdown={stats.statusBreakdown} />

      <div>
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted">
          Content & Files
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contentCards.map((card) => (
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
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        <p className="mt-1 text-sm text-muted">
          Common tasks to keep your pipeline moving
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {pendingCount > 0 && (
            <Link
              href="/admin/project-requests"
              className="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-400 transition-colors hover:bg-amber-500/20"
            >
              Review {pendingCount} New Request{pendingCount !== 1 ? "s" : ""}
            </Link>
          )}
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
          <Link
            href="/admin/settings"
            className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-violet-500/50 hover:bg-violet-500/10"
          >
            Account Settings
          </Link>
        </div>
      </div>
    </div>
  );
}
