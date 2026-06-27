import { NextRequest } from "next/server";
import { getDb } from "@/lib/mongodb";
import { requireSession } from "@/lib/auth";
import {
  jsonError,
  jsonOk,
  parseObjectId,
  serializeDoc,
  serializeDocs,
} from "@/lib/api-utils";
import type { ProjectRequest } from "@/lib/types";

export async function GET() {
  await requireSession();
  const db = await getDb();
  const items = await db
    .collection<ProjectRequest>("projectRequests")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return jsonOk(serializeDocs(items));
}

export async function PATCH(request: NextRequest) {
  await requireSession();
  const body = await request.json();
  const { id, ...updates } = body;
  const objectId = parseObjectId(id);
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("projectRequests").updateOne(
    { _id: objectId },
    { $set: { ...updates, updatedAt: new Date() } }
  );

  const item = await db
    .collection<ProjectRequest>("projectRequests")
    .findOne({ _id: objectId });
  return jsonOk(serializeDoc(item!));
}

export async function DELETE(request: NextRequest) {
  await requireSession();
  const { searchParams } = new URL(request.url);
  const objectId = parseObjectId(searchParams.get("id") ?? "");
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("projectRequests").deleteOne({ _id: objectId });
  return jsonOk({ success: true });
}
