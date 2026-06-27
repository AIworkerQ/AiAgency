import { NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { requireSession } from "@/lib/auth";
import {
  jsonError,
  jsonOk,
  parseObjectId,
  serializeDoc,
  serializeDocs,
} from "@/lib/api-utils";
import type { CaseStudy } from "@/lib/types";

const caseStudySchema = z.object({
  company: z.string().min(1),
  industry: z.string().min(1),
  challenge: z.string().min(1),
  solution: z.string().min(1),
  results: z.array(z.string()).min(1),
  metric: z.string().min(1),
  metricLabel: z.string().min(1),
  published: z.boolean().default(false),
});

export async function GET() {
  await requireSession();
  const db = await getDb();
  const studies = await db
    .collection<CaseStudy>("caseStudies")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return jsonOk(serializeDocs(studies));
}

export async function POST(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const parsed = caseStudySchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid data");

  const now = new Date();
  const db = await getDb();
  const result = await db.collection<CaseStudy>("caseStudies").insertOne({
    ...parsed.data,
    createdAt: now,
    updatedAt: now,
  });

  const study = await db
    .collection<CaseStudy>("caseStudies")
    .findOne({ _id: result.insertedId });
  return jsonOk(serializeDoc(study!), 201);
}

export async function PATCH(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const { id, ...updates } = body;
  const objectId = parseObjectId(id);
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("caseStudies").updateOne(
    { _id: objectId },
    { $set: { ...updates, updatedAt: new Date() } }
  );

  const study = await db
    .collection<CaseStudy>("caseStudies")
    .findOne({ _id: objectId });
  return jsonOk(serializeDoc(study!));
}

export async function DELETE(request: NextRequest) {
  await requireSession();
  const { searchParams } = new URL(request.url);
  const objectId = parseObjectId(searchParams.get("id") ?? "");
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("caseStudies").deleteOne({ _id: objectId });
  return jsonOk({ success: true });
}
