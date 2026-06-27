import { getSession } from "@/lib/auth";
import { LeadsManager } from "@/components/admin/leads-manager";

export default async function LeadsPage() {
  const session = await getSession();
  return <LeadsManager adminName={session?.name} />;
}
