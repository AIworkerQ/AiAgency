import { NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { requireSession } from "@/lib/auth";
import {
  jsonError,
  jsonOk,
  parseObjectId,
  serializeDocs,
} from "@/lib/api-utils";
import type { UploadedFile } from "@/lib/types";

export async function GET() {
  await requireSession();
  const db = await getDb();
  const files = await db
    .collection<UploadedFile>("uploads")
    .find({})
    .sort({ uploadedAt: -1 })
    .toArray();
  return jsonOk(serializeDocs(files));
}

export async function DELETE(request: NextRequest) {
  await requireSession();
  const { searchParams } = new URL(request.url);
  const objectId = parseObjectId(searchParams.get("id") ?? "");
  if (!objectId) return jsonError("Invalid ID");

  const db = await getDb();
  await db.collection("uploads").deleteOne({ _id: objectId });
  return jsonOk({ success: true });
}
