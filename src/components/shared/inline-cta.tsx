"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InlineCTAProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonHref?: string;
}

export function InlineCTA({
  title,
  description,
  buttonText = "Book Free Consultation",
  buttonHref = "/contact",
}: InlineCTAProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-600/15 to-blue-600/10 px-6 py-5 sm:flex-row sm:items-center"
    >
      <div>
        <p className="text-base font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-sm text-muted-subtle">{description}</p>
      </div>
      <Link href={buttonHref} className="shrink-0">
        <Button variant="gradient" size="sm">
          {buttonText}
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </Link>
    </motion.div>
  );
}
