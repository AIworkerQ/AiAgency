import { cn } from "@/lib/utils";
import type { RequestStatus } from "@/lib/types";

const statusStyles: Record<RequestStatus, string> = {
  new: "bg-blue-500/15 text-blue-400",
  contacted: "bg-amber-500/15 text-amber-400",
  qualified: "bg-violet-500/15 text-violet-400",
  closed: "bg-emerald-500/15 text-emerald-400",
};

export function StatusBadge({
  status,
  className,
}: {
  status: RequestStatus | string;
  className?: string;
}) {
  const style =
    statusStyles[status as RequestStatus] ?? "bg-foreground/10 text-muted";

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        style,
        className
      )}
    >
      {status}
    </span>
  );
}

export function PublishedBadge({ published }: { published: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
        published
          ? "bg-emerald-500/15 text-emerald-400"
          : "bg-foreground/10 text-muted"
      )}
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}
