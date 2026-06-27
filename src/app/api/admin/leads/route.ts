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
import type { Lead } from "@/lib/types";

const leadSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  company: z.string().min(1),
  phone: z.string().optional(),
  jobTitle: z.string().optional(),
  projectType: z.string().optional(),
  industry: z.string().optional(),
  requirements: z.string().optional(),
  challenge: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  notes: z.string().optional(),
  source: z.string().default("manual"),
  status: z.enum(["new", "contacted", "qualified", "closed"]).default("new"),
});

export async function GET() {
  await requireSession();
  const db = await getDb();
  const leads = await db
    .collection<Lead>("leads")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return jsonOk(serializeDocs(leads));
}

export async function POST(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid data");

  const now = new Date();
  const db = await getDb();
  const result = await db.collection<Lead>("leads").insertOne({
    ...parsed.data,
    challenge: parsed.data.challenge ?? "",
    projectType: parsed.data.projectType ?? "Other",
    budget: parsed.data.budget ?? "not-sure",
    timeline: parsed.data.timeline ?? "exploring",
    fileIds: [],
    createdAt: now,
    updatedAt: now,
  });

  const lead = await db.collection<Lead>("leads").findOne({ _id: result.insertedId });
  return jsonOk(serializeDoc(lead!), 201);
}

export async function PATCH(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const { id, ...updates } = body;
  const objectId = parseObjectId(id);
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("leads").updateOne(
    { _id: objectId },
    { $set: { ...updates, updatedAt: new Date() } }
  );

  const lead = await db.collection<Lead>("leads").findOne({ _id: objectId });
  return jsonOk(serializeDoc(lead!));
}

export async function DELETE(request: NextRequest) {
  await requireSession();
  const { searchParams } = new URL(request.url);
  const objectId = parseObjectId(searchParams.get("id") ?? "");
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("leads").deleteOne({ _id: objectId });
  return jsonOk({ success: true });
}
