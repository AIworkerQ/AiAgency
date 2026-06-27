"use client";

import { Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL ??
  "https://calendly.com/your-team/free-consultation";

export function CalendlyPlaceholder() {
  return (
    <div className="rounded-xl border border-white/10 bg-gradient-to-br from-violet-600/10 to-blue-600/5 p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20">
          <Calendar className="h-6 w-6 text-violet-300" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-semibold text-white">
            Book Your Free Consultation
          </h3>
          <p className="mt-1 text-sm text-white/50">
            Skip the wait — pick a time on our calendar for a 30-minute strategy
            call. No commitment required.
          </p>

          <div className="mt-4 rounded-lg border border-dashed border-white/15 bg-black/30 p-6 text-center">
            <p className="text-xs font-medium tracking-wider text-white/40 uppercase">
              Calendly Widget Placeholder
            </p>
            <p className="mt-2 text-sm text-white/60">
              Replace with your Calendly embed or link below
            </p>
            <div className="mx-auto mt-4 h-32 max-w-sm rounded-lg bg-white/5" />
          </div>

          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block"
          >
            <Button type="button" variant="outline" size="sm">
              Open Calendly
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
