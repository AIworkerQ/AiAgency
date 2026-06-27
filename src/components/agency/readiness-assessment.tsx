"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { StepProgress } from "@/components/agency/tool-shell";
import {
  calculateReadinessScore,
  readinessQuestions,
} from "@/lib/agency";
import { cn } from "@/lib/utils";

const levelColors = {
  early: "from-red-500 to-orange-500",
  developing: "from-orange-500 to-yellow-500",
  ready: "from-yellow-500 to-green-500",
  advanced: "from-green-500 to-emerald-500",
};

export function ReadinessAssessment() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ReturnType<typeof calculateReadinessScore> | null>(
    null
  );

  const currentQuestion = readinessQuestions[step - 1];
  const isComplete = step > readinessQuestions.length;

  function selectOption(value: number) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  }

  function goNext() {
    if (answers[currentQuestion.id] === undefined) return;
    if (step === readinessQuestions.length) {
      setResult(calculateReadinessScore(answers));
      setStep(step + 1);
    } else {
      setStep((s) => s + 1);
    }
  }

  function goBack() {
    if (isComplete) {
      setResult(null);
      setStep(readinessQuestions.length);
    } else {
      setStep((s) => Math.max(s - 1, 1));
    }
  }

  function restart() {
    setAnswers({});
    setResult(null);
    setStep(1);
  }

  return (
    <GlassCard hover={false} className="mx-auto max-w-2xl">
      {!isComplete && (
        <StepProgress current={step} total={readinessQuestions.length} />
      )}

      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <span className="mb-2 inline-block text-xs font-medium uppercase tracking-wider text-primary">
              {currentQuestion.category}
            </span>
            <h3 className="mb-6 text-xl font-semibold text-foreground">
              {currentQuestion.question}
            </h3>
            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const selected = answers[currentQuestion.id] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => selectOption(option.value)}
                    className={cn(
                      "w-full rounded-xl border p-4 text-left transition-all",
                      selected
                        ? "border-violet-500/60 bg-violet-500/10 ring-2 ring-violet-500/30"
                        : "border-border bg-card hover:border-border-strong"
                    )}
                  >
                    <p className="font-medium text-foreground">{option.label}</p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="relative mx-auto mb-6 h-40 w-40">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="url(#scoreGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${result.score * 2.64} 264`}
                    initial={{ strokeDasharray: "0 264" }}
                    animate={{ strokeDasharray: `${result.score * 2.64} 264` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Gauge className="mb-1 h-5 w-5 text-primary" />
                  <span className="text-3xl font-bold text-foreground">{result.score}</span>
                  <span className="text-xs text-muted-subtle">/ 100</span>
                </div>
              </div>

              <span
                className={cn(
                  "mb-2 inline-block rounded-full bg-gradient-to-r px-4 py-1 text-sm font-semibold text-white",
                  levelColors[result.level]
                )}
              >
                {result.title}
              </span>
              <p className="mb-6 text-sm leading-relaxed text-muted">
                {result.description}
              </p>

              <div className="rounded-xl border border-border bg-card p-5 text-left">
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  Recommended Next Steps
                </h4>
                <ul className="space-y-2">
                  {result.recommendations.map((rec) => (
                    <li
                      key={rec}
                      className="flex items-start gap-2 text-sm text-muted-strong"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>

      <div className="mt-8 flex items-center justify-between">
        {step > 1 ? (
          <Button variant="outline" size="sm" onClick={goBack}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        ) : (
          <div />
        )}
        {!isComplete ? (
          <Button
            variant="gradient"
            size="sm"
            onClick={goNext}
            disabled={answers[currentQuestion.id] === undefined}
          >
            {step === readinessQuestions.length ? "See Score" : "Next"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={restart}>
              Retake Assessment
            </Button>
            <Link href="/contact">
              <Button variant="gradient" size="sm">
                Book a Strategy Call
              </Button>
            </Link>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
