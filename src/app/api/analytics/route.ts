import { getDb } from "@/lib/mongodb";
import { requireSession } from "@/lib/auth";
import { jsonOk } from "@/lib/api-utils";
import type { AnalyticsSummary } from "@/lib/types";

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
  ] = await Promise.all([
    db.collection("leads").countDocuments(),
    db.collection("contactRequests").countDocuments(),
    db.collection("projectRequests").countDocuments(),
    db.collection("uploads").countDocuments(),
    db.collection("blogs").countDocuments(),
    db.collection("caseStudies").countDocuments(),
    db.collection("testimonials").countDocuments(),
    db.collection("leads").countDocuments({ createdAt: { $gte: weekAgo } }),
    db
      .collection("contactRequests")
      .countDocuments({ createdAt: { $gte: weekAgo } }),
    db
      .collection("projectRequests")
      .countDocuments({ createdAt: { $gte: weekAgo } }),
  ]);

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
  };

  return jsonOk(summary);
}
