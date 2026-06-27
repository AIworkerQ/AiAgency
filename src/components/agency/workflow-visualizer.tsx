"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { workflowEdges, workflowNodes, workflowSteps } from "@/lib/agency";
import { cn } from "@/lib/utils";

export function WorkflowVisualizer() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const currentNodeId = workflowSteps[activeStep];
  const completedSteps = new Set(workflowSteps.slice(0, activeStep));

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  function reset() {
    setActiveStep(0);
    setIsPlaying(true);
    setSelectedNode(null);
  }

  const selectedNodeData = workflowNodes.find((n) => n.id === selectedNode);

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <GlassCard hover={false} className="relative lg:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Customer Support Workflow
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <Button variant="outline" size="icon-sm" onClick={reset} aria-label="Reset">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 90"
            preserveAspectRatio="xMidYMid meet"
          >
            {workflowEdges.map((edge) => {
              const from = workflowNodes.find((n) => n.id === edge.from);
              const to = workflowNodes.find((n) => n.id === edge.to);
              if (!from || !to) return null;
              const isActive =
                completedSteps.has(edge.from) &&
                (completedSteps.has(edge.to) || edge.to === currentNodeId);
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={from.x}
                  y1={from.y + 3}
                  x2={to.x}
                  y2={to.y - 3}
                  stroke={isActive ? "rgba(139, 92, 246, 0.6)" : "rgba(255,255,255,0.1)"}
                  strokeWidth="0.3"
                  strokeDasharray={isActive ? "none" : "1 1"}
                />
              );
            })}
          </svg>

          {workflowNodes.map((node) => {
            const Icon = node.icon;
            const isActive = node.id === currentNodeId;
            const isComplete = completedSteps.has(node.id);
            const isSelected = selectedNode === node.id;

            return (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node.id)}
                animate={{
                  scale: isActive ? 1.08 : 1,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <div
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl border px-3 py-2 transition-all",
                    isActive
                      ? "border-violet-500/60 bg-violet-500/20 shadow-lg shadow-violet-500/20"
                      : isComplete
                        ? "border-green-500/30 bg-green-500/10"
                        : isSelected
                          ? "border-border-strong bg-card-hover"
                          : "border-border bg-surface-elevated"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg",
                      isActive
                        ? "bg-violet-500/30 text-accent"
                        : isComplete
                          ? "text-green-400"
                          : "text-muted-subtle"
                    )}
                  >
                    {isComplete && !isActive ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "whitespace-nowrap text-[10px] font-medium sm:text-xs",
                      isActive ? "text-foreground" : "text-muted"
                    )}
                  >
                    {node.label}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-4 flex gap-2">
          {workflowSteps.map((stepId, i) => (
            <button
              key={stepId}
              type="button"
              onClick={() => {
                setActiveStep(i);
                setIsPlaying(false);
              }}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                i <= activeStep
                  ? "bg-gradient-to-r from-violet-500 to-blue-500"
                  : "bg-card-hover"
              )}
            />
          ))}
        </div>
      </GlassCard>

      <GlassCard hover={false}>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Step Details</h3>
        <AnimatePresence mode="wait">
          {selectedNodeData ? (
            <motion.div
              key={selectedNodeData.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20">
                <selectedNodeData.icon className="h-6 w-6 text-accent" />
              </div>
              <h4 className="mb-2 text-base font-semibold text-foreground">
                {selectedNodeData.label}
              </h4>
              <p className="text-sm leading-relaxed text-muted">
                {selectedNodeData.description}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="current"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {(() => {
                const current = workflowNodes.find((n) => n.id === currentNodeId);
                if (!current) return null;
                const Icon = current.icon;
                return (
                  <>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h4 className="mb-2 text-base font-semibold text-foreground">
                      {current.label}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted">
                      {current.description}
                    </p>
                    <p className="mt-4 text-xs text-muted-subtle">
                      Click any node to inspect it, or use the timeline below.
                    </p>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 space-y-2 border-t border-border pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-subtle">
            All Steps
          </p>
          {workflowNodes.map((node) => {
            const isComplete = completedSteps.has(node.id);
            const isActive = node.id === currentNodeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  isActive
                    ? "bg-violet-500/10 text-foreground"
                    : "text-muted-subtle hover:bg-card hover:text-muted-strong"
                )}
              >
                {isComplete ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                ) : (
                  <span className="h-4 w-4 shrink-0 rounded-full border border-border-strong" />
                )}
                {node.label}
              </button>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
