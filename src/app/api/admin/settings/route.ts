import { z } from "zod";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import {
  hashPassword,
  requireSession,
  verifyPassword,
} from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api-utils";
import type { Admin } from "@/lib/types";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
});

export async function GET() {
  try {
    const session = await requireSession();
    const db = await getDb();
    const admin = await db.collection<Admin>("admins").findOne({
      _id: new ObjectId(session.adminId),
    });

    if (!admin) {
      return jsonError("Admin not found", 404);
    }

    return jsonOk({
      email: admin.email,
      name: admin.name,
      createdAt: admin.createdAt,
    });
  } catch {
    return jsonError("Unauthorized", 401);
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await requireSession();
    const body = await request.json();
    const parsed = passwordSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid input");
    }

    const { currentPassword, newPassword } = parsed.data;
    const db = await getDb();
    const admin = await db.collection<Admin>("admins").findOne({
      _id: new ObjectId(session.adminId),
    });

    if (!admin) {
      return jsonError("Admin not found", 404);
    }

    const valid = await verifyPassword(currentPassword, admin.passwordHash);
    if (!valid) {
      return jsonError("Current password is incorrect", 403);
    }

    await db.collection("admins").updateOne(
      { _id: admin._id },
      { $set: { passwordHash: await hashPassword(newPassword) } }
    );

    return jsonOk({ success: true });
  } catch {
    return jsonError("Unauthorized", 401);
  }
}
