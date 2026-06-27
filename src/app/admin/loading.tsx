import { adminMetadata } from "@/lib/metadata";

export const metadata = adminMetadata();

export default function AdminLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" aria-busy="true">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
      <span className="sr-only">Loading admin panel...</span>
    </div>
  );
}
