import { Skeleton } from "@/components/ui/skeleton";

/** Full-page skeleton shown during route transitions via loading.tsx. */
export function PageSkeleton() {
  return (
    <div className="min-h-screen pt-32 pb-24" aria-busy="true" aria-label="Loading page">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero skeleton */}
        <div className="mx-auto max-w-3xl text-center">
          <Skeleton className="mx-auto mb-4 h-7 w-32 rounded-full" />
          <Skeleton className="mx-auto mb-4 h-12 w-full max-w-lg" />
          <Skeleton className="mx-auto h-6 w-full max-w-md" />
        </div>

        {/* Cards grid skeleton */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <Skeleton className="mb-4 h-12 w-12 rounded-xl" />
              <Skeleton className="mb-2 h-6 w-3/4" />
              <Skeleton className="mb-2 h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
