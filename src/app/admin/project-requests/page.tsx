import { getSession } from "@/lib/auth";
import { ProjectRequestsManager } from "@/components/admin/project-requests-manager";

export default async function ProjectRequestsPage() {
  const session = await getSession();
  return <ProjectRequestsManager adminName={session?.name} />;
}
