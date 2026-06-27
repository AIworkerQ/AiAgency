import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpinnerProps {
  className?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "h-4 w-4",
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

/** Accessible loading spinner for buttons, pages, and async states. */
export function Spinner({ className, label = "Loading", size = "md" }: SpinnerProps) {
  return (
    <div role="status" className={cn("inline-flex items-center justify-center", className)}>
      <Loader2
        className={cn("animate-spin text-violet-400", sizeMap[size])}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
