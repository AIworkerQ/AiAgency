import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { requireSession } from "@/lib/auth";

export function jsonOk<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function withAuth<T>(
  handler: () => Promise<NextResponse<T>>
): Promise<NextResponse> {
  try {
    await requireSession();
    return await handler();
  } catch {
    return jsonError("Unauthorized", 401);
  }
}

export function parseObjectId(id: string): ObjectId | null {
  if (!ObjectId.isValid(id)) return null;
  return new ObjectId(id);
}

export function serializeDoc<T extends { _id?: ObjectId }>(
  doc: T
): Omit<T, "_id"> & { _id: string } {
  return {
    ...doc,
    _id: doc._id!.toString(),
  };
}

export function serializeDocs<T extends { _id?: ObjectId }>(
  docs: T[]
): (Omit<T, "_id"> & { _id: string })[] {
  return docs.map(serializeDoc);
}
