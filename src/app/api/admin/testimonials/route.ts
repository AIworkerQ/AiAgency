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
import type { Testimonial } from "@/lib/types";

const testimonialSchema = z.object({
  name: z.string().min(1),
  role: z.string().optional(),
  company: z.string().optional(),
  quote: z.string().min(1),
  rating: z.number().min(1).max(5).default(5),
  metric: z.string().optional(),
  metricLabel: z.string().optional(),
  published: z.boolean().default(false),
});

export async function GET() {
  await requireSession();
  const db = await getDb();
  const items = await db
    .collection<Testimonial>("testimonials")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return jsonOk(serializeDocs(items));
}

export async function POST(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid data");

  const now = new Date();
  const db = await getDb();
  const result = await db.collection<Testimonial>("testimonials").insertOne({
    ...parsed.data,
    createdAt: now,
    updatedAt: now,
  });

  const item = await db
    .collection<Testimonial>("testimonials")
    .findOne({ _id: result.insertedId });
  return jsonOk(serializeDoc(item!), 201);
}

export async function PATCH(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const { id, ...updates } = body;
  const objectId = parseObjectId(id);
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("testimonials").updateOne(
    { _id: objectId },
    { $set: { ...updates, updatedAt: new Date() } }
  );

  const item = await db
    .collection<Testimonial>("testimonials")
    .findOne({ _id: objectId });
  return jsonOk(serializeDoc(item!));
}

export async function DELETE(request: NextRequest) {
  await requireSession();
  const { searchParams } = new URL(request.url);
  const objectId = parseObjectId(searchParams.get("id") ?? "");
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("testimonials").deleteOne({ _id: objectId });
  return jsonOk({ success: true });
}
