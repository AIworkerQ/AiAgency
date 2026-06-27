"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { heroFlowSteps } from "@/lib/constants";
import { ArrowDown, Bot, CheckCircle2 } from "lucide-react";

export function AnimatedDashboard() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % heroFlowSteps.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600/30 via-blue-600/20 to-cyan-600/30 blur-xl animate-pulse-glow" />
      <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface-elevated shadow-2xl shadow-shadow/40 backdrop-blur-2xl">
        <div className="border-b border-border bg-card px-5 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
            </div>
            <div className="flex items-center gap-2">
              <Bot className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-medium text-muted-subtle">AI Employee Live</span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2 p-5 sm:p-6">
          {heroFlowSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStep;
            const isComplete = index < activeStep;

            return (
              <div key={step.label}>
                <motion.div
                  animate={{
                    borderColor: isActive
                      ? "rgba(139, 92, 246, 0.45)"
                      : isComplete
                        ? "rgba(34, 197, 94, 0.25)"
                        : "rgba(255, 255, 255, 0.08)",
                    backgroundColor: isActive
                      ? "rgba(139, 92, 246, 0.08)"
                      : "rgba(255, 255, 255, 0.02)",
                  }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-3 rounded-xl border p-3.5 sm:gap-4 sm:p-4"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 sm:h-10 sm:w-10 ${
                      isActive
                        ? "bg-violet-500/25 text-accent"
                        : isComplete
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-card text-muted-subtle"
                    }`}
                  >
                    {isComplete ? (
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                    ) : (
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-sm font-medium transition-colors duration-300 ${
                        isActive ? "text-foreground" : "text-muted"
                      }`}
                    >
                      {step.label}
                    </p>
                    {isActive && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "linear" }}
                        className="mt-2 h-0.5 rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                      />
                    )}
                  </div>
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="h-2 w-2 shrink-0 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.6)]"
                      />
                    )}
                  </AnimatePresence>
                </motion.div>
                {index < heroFlowSteps.length - 1 && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown className="h-3.5 w-3.5 text-foreground/15" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
