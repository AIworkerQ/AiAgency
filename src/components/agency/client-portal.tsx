"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { portalProjects } from "@/lib/agency";
import { cn } from "@/lib/utils";

const statusConfig = {
  discovery: { label: "Discovery", color: "text-blue-400 bg-blue-500/10" },
  development: { label: "Development", color: "text-primary bg-violet-500/10" },
  testing: { label: "Testing", color: "text-yellow-400 bg-yellow-500/10" },
  live: { label: "Live", color: "text-green-400 bg-green-500/10" },
};

const milestoneIcons = {
  completed: CheckCircle2,
  "in-progress": Loader2,
  upcoming: Circle,
};

export function ClientPortal() {
  const [selectedProject, setSelectedProject] = useState(portalProjects[0].id);
  const project = portalProjects.find((p) => p.id === selectedProject)!;
  const status = statusConfig[project.status];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {portalProjects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedProject(p.id)}
            className={cn(
              "rounded-xl border px-4 py-3 text-left transition-all",
              selectedProject === p.id
                ? "border-violet-500/50 bg-violet-500/10"
                : "border-border bg-card hover:border-border-strong"
            )}
          >
            <p className="text-sm font-semibold text-foreground">{p.name}</p>
            <p className="text-xs text-muted-subtle">{p.client}</p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard hover={false} className="lg:col-span-2">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-foreground">{project.name}</h3>
              <p className="text-sm text-muted-subtle">{project.client}</p>
            </div>
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                status.color
              )}
            >
              {status.label}
            </span>
          </div>

          <div className="mb-8">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted">Overall Progress</span>
              <span className="font-semibold text-foreground">{project.progress}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-card-hover">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
              />
            </div>
          </div>

          <div className="space-y-0">
            {project.milestones.map((milestone, index) => {
              const Icon = milestoneIcons[milestone.status];
              return (
                <div key={milestone.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full",
                        milestone.status === "completed"
                          ? "bg-green-500/20 text-green-400"
                          : milestone.status === "in-progress"
                            ? "bg-violet-500/20 text-accent"
                            : "bg-card text-muted-subtle"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          milestone.status === "in-progress" && "animate-spin"
                        )}
                      />
                    </div>
                    {index < project.milestones.length - 1 && (
                      <div
                        className={cn(
                          "w-0.5 flex-1 min-h-[40px]",
                          milestone.status === "completed"
                            ? "bg-green-500/30"
                            : "bg-card-hover"
                        )}
                      />
                    )}
                  </div>
                  <div className="pb-8">
                    <div className="flex items-center gap-2">
                      <h4
                        className={cn(
                          "font-medium",
                          milestone.status === "upcoming"
                            ? "text-muted-subtle"
                            : "text-foreground"
                        )}
                      >
                        {milestone.title}
                      </h4>
                      <span className="flex items-center gap-1 text-xs text-muted-subtle">
                        <Calendar className="h-3 w-3" />
                        {milestone.date}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-subtle">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard hover={false}>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Next Action</h4>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-sm text-muted-strong">{project.nextAction}</p>
            </div>
          </GlassCard>

          <GlassCard hover={false}>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Project Summary
            </h4>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-subtle">Status</dt>
                <dd className="font-medium text-foreground">{status.label}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-subtle">Progress</dt>
                <dd className="font-medium text-foreground">{project.progress}%</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-subtle">Milestones</dt>
                <dd className="font-medium text-foreground">
                  {project.milestones.filter((m) => m.status === "completed").length}
                  /{project.milestones.length}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-subtle">Client</dt>
                <dd className="font-medium text-foreground">{project.client}</dd>
              </div>
            </dl>
          </GlassCard>

          <p className="text-center text-xs text-muted-subtle">
            Demo portal · Real clients access via secure login
          </p>
        </div>
      </div>
    </div>
  );
}
