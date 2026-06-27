import { NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { jsonError, jsonOk } from "@/lib/api-utils";
import type { ContactRequest } from "@/lib/types";

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(1),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid data");

  const now = new Date();
  const db = await getDb();
  await db.collection<ContactRequest>("contactRequests").insertOne({
    ...parsed.data,
    status: "new",
    createdAt: now,
    updatedAt: now,
  });

  return jsonOk({ success: true }, 201);
}
