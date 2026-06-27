import { getSession } from "@/lib/auth";
import { FilesManager } from "@/components/admin/files-manager";

export default async function FilesPage() {
  const session = await getSession();
  return <FilesManager adminName={session?.name} />;
}
