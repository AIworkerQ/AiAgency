import { getSession } from "@/lib/auth";
import { SettingsManager } from "@/components/admin/settings-manager";

export default async function AdminSettingsPage() {
  const session = await getSession();

  return <SettingsManager adminName={session?.name} />;
}
