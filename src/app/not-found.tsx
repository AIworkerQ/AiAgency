"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600">
          <Bot className="h-8 w-8 text-white" />
        </div>
        <p className="text-sm font-medium uppercase tracking-wider text-primary">
          404 — Page Not Found
        </p>
        <h1 className="mt-4 text-4xl font-bold text-foreground sm:text-5xl">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-4 max-w-md text-muted">
          The page you&apos;re looking for may have been moved or removed.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link href="/">
            <Button variant="gradient" size="lg">
              <Home className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" size="lg">
              Contact {siteConfig.name}
            </Button>
          </Link>
        </div>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1 text-sm text-muted-subtle transition-colors hover:text-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          Go back
        </Link>
      </motion.div>
    </div>
  );
}
