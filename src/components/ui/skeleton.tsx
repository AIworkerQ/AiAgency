import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-card-hover",
        className
      )}
      aria-hidden="true"
      {...props}
    />
  );
}

export { Skeleton };
