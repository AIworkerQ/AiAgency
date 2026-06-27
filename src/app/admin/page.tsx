import { getSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";
import { DashboardOverview } from "@/components/admin/dashboard-overview";

export default async function AdminDashboardPage() {
  const session = await getSession();

  return (
    <AdminShell
      title="Dashboard"
      description="Overview of your business metrics"
      adminName={session?.name}
    >
      <DashboardOverview />
    </AdminShell>
  );
}
