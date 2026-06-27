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
import type { BlogPost } from "@/lib/types";

const blogSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  category: z.string().min(1),
  content: z.array(z.string()).min(1),
  readTime: z.string().default("5 min read"),
  published: z.boolean().default(false),
});

export async function GET() {
  await requireSession();
  const db = await getDb();
  const posts = await db
    .collection<BlogPost>("blogs")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return jsonOk(serializeDocs(posts));
}

export async function POST(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const parsed = blogSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid data");

  const now = new Date();
  const db = await getDb();
  const existing = await db.collection("blogs").findOne({ slug: parsed.data.slug });
  if (existing) return jsonError("Slug already exists");

  const result = await db.collection<BlogPost>("blogs").insertOne({
    ...parsed.data,
    createdAt: now,
    updatedAt: now,
  });

  const post = await db.collection<BlogPost>("blogs").findOne({ _id: result.insertedId });
  return jsonOk(serializeDoc(post!), 201);
}

export async function PATCH(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const { id, ...updates } = body;
  const objectId = parseObjectId(id);
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("blogs").updateOne(
    { _id: objectId },
    { $set: { ...updates, updatedAt: new Date() } }
  );

  const post = await db.collection<BlogPost>("blogs").findOne({ _id: objectId });
  return jsonOk(serializeDoc(post!));
}

export async function DELETE(request: NextRequest) {
  await requireSession();
  const { searchParams } = new URL(request.url);
  const objectId = parseObjectId(searchParams.get("id") ?? "");
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("blogs").deleteOne({ _id: objectId });
  return jsonOk({ success: true });
}
