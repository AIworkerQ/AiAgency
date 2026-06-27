"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/section-header";

interface CTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export function CTA({
  title = "Ready to Build Your AI Employee?",
  description = "Let's discuss your business and build an AI solution that saves time, reduces costs, and grows your company.",
  buttonText = "Book Free Consultation",
  buttonHref = "/contact",
  secondaryText = "View Case Studies",
  secondaryHref = "/case-studies",
}: CTAProps) {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 via-blue-600/10 to-cyan-600/20 p-8 backdrop-blur-xl sm:p-12 lg:p-16"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative text-center">
            <SectionHeader
              title={title}
              description={description}
              className="mb-8"
            />
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href={buttonHref}>
                <Button variant="gradient" size="lg">
                  <Calendar className="h-4 w-4" />
                  {buttonText}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href={secondaryHref}>
                <Button variant="outline" size="lg">
                  {secondaryText}
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
