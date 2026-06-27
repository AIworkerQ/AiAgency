import { NextRequest } from "next/server";
import { z } from "zod";
import {
  authenticateAdmin,
  createSessionToken,
  ensureDefaultAdmin,
  setSessionCookie,
} from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api-utils";
import {
  isMongoConnectionError,
  mongoConnectionMessage,
} from "@/lib/mongo-errors";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(request: NextRequest) {
  try {
    await ensureDefaultAdmin();
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Invalid email or password", 400);
    }

    const session = await authenticateAdmin(
      parsed.data.email,
      parsed.data.password
    );

    if (!session) {
      return jsonError("Invalid credentials", 401);
    }

    const token = await createSessionToken(session);
    await setSessionCookie(token);

    return jsonOk({ admin: { email: session.email, name: session.name } });
  } catch (error) {
    console.error("Login error:", error);
    if (isMongoConnectionError(error)) {
      return jsonError(mongoConnectionMessage(), 503);
    }
    return jsonError("Internal server error", 500);
  }
}
