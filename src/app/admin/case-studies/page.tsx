import { getSession } from "@/lib/auth";
import { CaseStudiesManager } from "@/components/admin/case-studies-manager";

export default async function CaseStudiesPage() {
  const session = await getSession();
  return <CaseStudiesManager adminName={session?.name} />;
}
