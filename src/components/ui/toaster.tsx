"use client";

import { Toaster as SonnerToaster } from "sonner";

/** Global toast container — mount once in root layout via AppProviders. */
export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      toastOptions={{
        classNames: {
          toast:
            "group rounded-xl border border-border bg-surface-elevated text-foreground shadow-xl backdrop-blur-xl",
          title: "text-foreground font-medium",
          description: "text-muted",
          success: "border-emerald-500/30",
          error: "border-red-500/30",
          actionButton: "bg-violet-600 text-white",
          cancelButton: "bg-card-hover text-foreground",
        },
      }}
      closeButton
      richColors
    />
  );
}
