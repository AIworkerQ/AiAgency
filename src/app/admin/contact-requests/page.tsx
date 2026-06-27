import { getSession } from "@/lib/auth";
import { ContactRequestsManager } from "@/components/admin/contact-requests-manager";

export default async function ContactRequestsPage() {
  const session = await getSession();
  return <ContactRequestsManager adminName={session?.name} />;
}
