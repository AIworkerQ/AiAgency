import { getSession } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api-utils";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return jsonError("Unauthorized", 401);
  }
  return jsonOk({ admin: { email: session.email, name: session.name } });
}
