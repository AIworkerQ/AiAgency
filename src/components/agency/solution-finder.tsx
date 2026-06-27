"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { StepProgress } from "@/components/agency/tool-shell";
import {
  getSolutionRecommendations,
  solutionQuestions,
  type SolutionRecommendation,
} from "@/lib/agency";
import { cn } from "@/lib/utils";

export function SolutionFinder() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<SolutionRecommendation[] | null>(null);

  const currentQuestion = solutionQuestions[step - 1];
  const isComplete = step > solutionQuestions.length;

  function selectOption(value: string) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  }

  function goNext() {
    if (!answers[currentQuestion.id]) return;
    if (step === solutionQuestions.length) {
      setResults(getSolutionRecommendations({ ...answers, [currentQuestion.id]: answers[currentQuestion.id] }));
      setStep(step + 1);
    } else {
      setStep((s) => s + 1);
    }
  }

  function goBack() {
    if (isComplete) {
      setResults(null);
      setStep(solutionQuestions.length);
    } else {
      setStep((s) => Math.max(s - 1, 1));
    }
  }

  function restart() {
    setAnswers({});
    setResults(null);
    setStep(1);
  }

  return (
    <GlassCard hover={false} className="mx-auto max-w-2xl">
      {!isComplete && (
        <StepProgress
          current={step}
          total={solutionQuestions.length}
          labels={solutionQuestions.map((q) => q.question.slice(0, 30) + "...")}
        />
      )}

      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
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
                      "relative w-full rounded-xl border p-4 text-left transition-all",
                      selected
                        ? "border-violet-500/60 bg-violet-500/10 ring-2 ring-violet-500/30"
                        : "border-border bg-card hover:border-border-strong"
                    )}
                  >
                    {selected && (
                      <span className="absolute top-4 right-4 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600">
                        <Check className="h-3 w-3 text-white" />
                      </span>
                    )}
                    <p className="pr-8 font-medium text-foreground">{option.label}</p>
                    {option.description && (
                      <p className="mt-1 text-sm text-muted-subtle">{option.description}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20">
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Your Recommended AI Solutions
                </h3>
                <p className="text-sm text-muted-subtle">
                  Based on your answers, here are the best fits for your business.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {results?.map((rec, index) => (
                <div
                  key={rec.category}
                  className={cn(
                    "rounded-xl border p-5",
                    index === 0
                      ? "border-violet-500/40 bg-violet-500/5"
                      : "border-border bg-card"
                  )}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-foreground">{rec.title}</h4>
                    <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs font-medium text-accent">
                      {rec.matchPercent}% match
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-muted">{rec.description}</p>
                  <ul className="mb-4 space-y-1">
                    {rec.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-muted-strong">
                        <Check className="h-3.5 w-3.5 shrink-0 text-green-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 text-xs text-muted-subtle">
                    <span>Timeline: {rec.timeline}</span>
                    <span>Investment: {rec.estimatedInvestment}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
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
            disabled={!answers[currentQuestion.id]}
          >
            {step === solutionQuestions.length ? "See Results" : "Next"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={restart}>
              Start Over
            </Button>
            <Link href="/contact">
              <Button variant="gradient" size="sm">
                Get a Custom Quote
              </Button>
            </Link>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
