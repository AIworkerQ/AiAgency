import { getSession } from "@/lib/auth";
import { TestimonialsManager } from "@/components/admin/testimonials-manager";

export default async function TestimonialsPage() {
  const session = await getSession();
  return <TestimonialsManager adminName={session?.name} />;
}
