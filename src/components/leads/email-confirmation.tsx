"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/lib/constants";

interface EmailConfirmationProps {
  name: string;
  email: string;
  leadId?: string;
}

export function EmailConfirmation({ name, email, leadId }: EmailConfirmationProps) {
  const firstName = name.split(" ")[0] || "there";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
    >
      <div className="border-b border-white/10 bg-gradient-to-r from-violet-600/20 to-blue-600/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-white/50">Confirmation sent</p>
            <p className="text-base font-semibold text-white">Check your inbox</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4 flex items-center gap-2 text-sm text-white/50">
          <Mail className="h-4 w-4" />
          <span>Email preview</span>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-5">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-xs text-white/40">From</p>
              <p className="text-sm text-white">{siteConfig.name} &lt;{siteConfig.email}&gt;</p>
            </div>
            <Send className="h-4 w-4 text-white/30" />
          </div>

          <div className="mb-4">
            <p className="text-xs text-white/40">To</p>
            <p className="text-sm text-white">{email}</p>
          </div>

          <div className="mb-4">
            <p className="text-xs text-white/40">Subject</p>
            <p className="text-sm font-medium text-white">
              Your free AI consultation request is confirmed
            </p>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-white/70">
            <p>Hi {firstName},</p>
            <p>
              Thank you for reaching out to {siteConfig.name}! We&apos;ve received your
              project details and our team is reviewing your requirements.
            </p>
            <p>
              <strong className="text-white">What happens next?</strong>
            </p>
            <ul className="list-inside list-disc space-y-1 text-white/60">
              <li>A specialist will review your submission within 24 hours</li>
              <li>We&apos;ll email you to schedule your free 30-minute strategy call</li>
              <li>Come prepared with your top business challenges — we&apos;ll map the best AI approach</li>
            </ul>
            {leadId && (
              <p className="text-xs text-white/40">
                Reference ID: <span className="font-mono text-white/60">{leadId}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
