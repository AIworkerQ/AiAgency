import { getSession } from "@/lib/auth";
import { BlogManager } from "@/components/admin/blog-manager";

export default async function BlogPage() {
  const session = await getSession();
  return <BlogManager adminName={session?.name} />;
}
