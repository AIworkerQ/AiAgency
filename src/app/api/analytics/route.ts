import { getDb } from "@/lib/mongodb";
import { requireSession } from "@/lib/auth";
import { jsonOk } from "@/lib/api-utils";
import type {
  ActivityItem,
  AnalyticsSummary,
  RequestStatus,
} from "@/lib/types";

const STATUSES: RequestStatus[] = ["new", "contacted", "qualified", "closed"];

function emptyStatusCounts(): Record<RequestStatus, number> {
  return { new: 0, contacted: 0, qualified: 0, closed: 0 };
}

function countByStatus(
  docs: { status?: string }[]
): Record<RequestStatus, number> {
  const counts = emptyStatusCounts();
  for (const doc of docs) {
    const status = doc.status as RequestStatus;
    if (status in counts) counts[status]++;
  }
  return counts;
}

function buildWeeklySubmissions(
  leads: { createdAt: Date }[],
  contacts: { createdAt: Date }[],
  projects: { createdAt: Date }[]
) {
  const days: { date: string; label: string; count: number }[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const next = new Date(d);
    next.setDate(next.getDate() + 1);

    const count =
      leads.filter((l) => l.createdAt >= d && l.createdAt < next).length +
      contacts.filter((c) => c.createdAt >= d && c.createdAt < next).length +
      projects.filter((p) => p.createdAt >= d && p.createdAt < next).length;

    days.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      count,
    });
  }

  return days;
}

function buildRecentActivity(
  leads: { _id: { toString(): string }; name: string; company?: string; status: string; createdAt: Date }[],
  contacts: { _id: { toString(): string }; name: string; subject?: string; status: string; createdAt: Date }[],
  projects: { _id: { toString(): string }; name: string; company?: string; status: string; createdAt: Date }[],
  blogs: { _id: { toString(): string }; title: string; published: boolean; createdAt: Date }[],
  caseStudies: { _id: { toString(): string }; company: string; published: boolean; createdAt: Date }[],
  testimonials: { _id: { toString(): string }; name: string; published: boolean; createdAt: Date }[]
): ActivityItem[] {
  const items: ActivityItem[] = [
    ...leads.map((l) => ({
      id: l._id.toString(),
      type: "lead" as const,
      title: l.name,
      subtitle: l.company,
      status: l.status,
      href: "/admin/leads",
      createdAt: l.createdAt.toISOString(),
    })),
    ...contacts.map((c) => ({
      id: c._id.toString(),
      type: "contact" as const,
      title: c.name,
      subtitle: c.subject,
      status: c.status,
      href: "/admin/contact-requests",
      createdAt: c.createdAt.toISOString(),
    })),
    ...projects.map((p) => ({
      id: p._id.toString(),
      type: "project" as const,
      title: p.name,
      subtitle: p.company,
      status: p.status,
      href: "/admin/project-requests",
      createdAt: p.createdAt.toISOString(),
    })),
    ...blogs.map((b) => ({
      id: b._id.toString(),
      type: "blog" as const,
      title: b.title,
      status: b.published ? "published" : "draft",
      href: "/admin/blog",
      createdAt: b.createdAt.toISOString(),
    })),
    ...caseStudies.map((c) => ({
      id: c._id.toString(),
      type: "case-study" as const,
      title: c.company,
      status: c.published ? "published" : "draft",
      href: "/admin/case-studies",
      createdAt: c.createdAt.toISOString(),
    })),
    ...testimonials.map((t) => ({
      id: t._id.toString(),
      type: "testimonial" as const,
      title: t.name,
      status: t.published ? "published" : "draft",
      href: "/admin/testimonials",
      createdAt: t.createdAt.toISOString(),
    })),
  ];

  return items
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 12);
}

export async function GET() {
  await requireSession();
  const db = await getDb();
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [
    leads,
    contactRequests,
    projectRequests,
    uploadedFiles,
    blogPosts,
    caseStudies,
    testimonials,
    newLeads,
    newContacts,
    newProjects,
    publishedBlogPosts,
    publishedCaseStudies,
    publishedTestimonials,
    allLeads,
    allContacts,
    allProjects,
    recentLeads,
    recentContacts,
    recentProjects,
    recentBlogs,
    recentCaseStudies,
    recentTestimonials,
  ] = await Promise.all([
    db.collection("leads").countDocuments(),
    db.collection("contactRequests").countDocuments(),
    db.collection("projectRequests").countDocuments(),
    db.collection("uploads").countDocuments(),
    db.collection("blogs").countDocuments(),
    db.collection("caseStudies").countDocuments(),
    db.collection("testimonials").countDocuments(),
    db.collection("leads").countDocuments({ createdAt: { $gte: weekAgo } }),
    db.collection("contactRequests").countDocuments({ createdAt: { $gte: weekAgo } }),
    db.collection("projectRequests").countDocuments({ createdAt: { $gte: weekAgo } }),
    db.collection("blogs").countDocuments({ published: true }),
    db.collection("caseStudies").countDocuments({ published: true }),
    db.collection("testimonials").countDocuments({ published: true }),
    db.collection("leads").find({ status: { $in: STATUSES } }).project({ status: 1 }).toArray(),
    db.collection("contactRequests").find({ status: { $in: STATUSES } }).project({ status: 1 }).toArray(),
    db.collection("projectRequests").find({ status: { $in: STATUSES } }).project({ status: 1 }).toArray(),
    db.collection("leads").find().sort({ createdAt: -1 }).limit(5).toArray(),
    db.collection("contactRequests").find().sort({ createdAt: -1 }).limit(5).toArray(),
    db.collection("projectRequests").find().sort({ createdAt: -1 }).limit(5).toArray(),
    db.collection("blogs").find().sort({ createdAt: -1 }).limit(3).toArray(),
    db.collection("caseStudies").find().sort({ createdAt: -1 }).limit(3).toArray(),
    db.collection("testimonials").find().sort({ createdAt: -1 }).limit(3).toArray(),
  ]);

  const weekLeads = await db
    .collection("leads")
    .find({ createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } })
    .project({ createdAt: 1 })
    .toArray();
  const weekContacts = await db
    .collection("contactRequests")
    .find({ createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } })
    .project({ createdAt: 1 })
    .toArray();
  const weekProjects = await db
    .collection("projectRequests")
    .find({ createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } })
    .project({ createdAt: 1 })
    .toArray();

  const summary: AnalyticsSummary = {
    leads,
    contactRequests,
    projectRequests,
    uploadedFiles,
    blogPosts,
    caseStudies,
    testimonials,
    newLeads,
    newContacts,
    newProjects,
    publishedBlogPosts,
    publishedCaseStudies,
    publishedTestimonials,
    statusBreakdown: {
      leads: countByStatus(allLeads),
      contactRequests: countByStatus(allContacts),
      projectRequests: countByStatus(allProjects),
    },
    weeklySubmissions: buildWeeklySubmissions(
      weekLeads as { createdAt: Date }[],
      weekContacts as { createdAt: Date }[],
      weekProjects as { createdAt: Date }[]
    ),
    recentActivity: buildRecentActivity(
      recentLeads as unknown as Parameters<typeof buildRecentActivity>[0],
      recentContacts as unknown as Parameters<typeof buildRecentActivity>[1],
      recentProjects as unknown as Parameters<typeof buildRecentActivity>[2],
      recentBlogs as unknown as Parameters<typeof buildRecentActivity>[3],
      recentCaseStudies as unknown as Parameters<typeof buildRecentActivity>[4],
      recentTestimonials as unknown as Parameters<typeof buildRecentActivity>[5]
    ),
  };

  return jsonOk(summary);
}
