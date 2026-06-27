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
            "group rounded-xl border border-white/10 bg-zinc-900/95 text-white shadow-xl backdrop-blur-xl",
          title: "text-white font-medium",
          description: "text-white/60",
          success: "border-emerald-500/30",
          error: "border-red-500/30",
          actionButton: "bg-violet-600 text-white",
          cancelButton: "bg-white/10 text-white",
        },
      }}
      closeButton
      richColors
    />
  );
}
