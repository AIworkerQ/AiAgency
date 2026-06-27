"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Bot, Zap } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { agentExamples, agentTypeIcons } from "@/lib/agency";
import { cn } from "@/lib/utils";

const statusStyles = {
  active: { dot: "bg-green-400", label: "Active", pulse: true },
  processing: { dot: "bg-yellow-400", label: "Processing", pulse: true },
  idle: { dot: "bg-white/30", label: "Idle", pulse: false },
};

export function AgentDashboard() {
  const [selectedAgent, setSelectedAgent] = useState(agentExamples[0].id);
  const [liveStats, setLiveStats] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    agentExamples.forEach((a) => {
      initial[a.id] = a.tasksToday;
    });
    return initial;
  });

  const agent = agentExamples.find((a) => a.id === selectedAgent)!;
  const Icon = agentTypeIcons[agent.type] ?? Bot;
  const status = statusStyles[agent.status];

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats((prev) => {
        const next = { ...prev };
        agentExamples.forEach((a) => {
          if (a.status !== "idle" && Math.random() > 0.5) {
            next[a.id] = (next[a.id] ?? a.tasksToday) + 1;
          }
        });
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {agentExamples.map((a) => {
          const AgentIcon = agentTypeIcons[a.type] ?? Bot;
          const s = statusStyles[a.status];
          return (
            <button
              key={a.id}
              type="button"
              onClick={() => setSelectedAgent(a.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-all",
                selectedAgent === a.id
                  ? "border-violet-500/50 bg-violet-500/10"
                  : "border-white/10 bg-white/[0.03] hover:border-white/20"
              )}
            >
              <div className="mb-2 flex items-center justify-between">
                <AgentIcon className="h-5 w-5 text-violet-300" />
                <span className="relative flex h-2 w-2">
                  {s.pulse && (
                    <span
                      className={cn(
                        "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
                        s.dot
                      )}
                    />
                  )}
                  <span className={cn("relative inline-flex h-2 w-2 rounded-full", s.dot)} />
                </span>
              </div>
              <p className="text-sm font-semibold text-white">{a.name}</p>
              <p className="text-xs text-white/50">{a.type}</p>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard hover={false} className="lg:col-span-2">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20">
              <Icon className="h-7 w-7 text-violet-300" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">{agent.name}</h3>
              <div className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", status.dot)} />
                <span className="text-sm text-white/50">{status.label}</span>
              </div>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
              <p className="text-2xl font-bold text-white">
                {(liveStats[agent.id] ?? agent.tasksToday).toLocaleString()}
              </p>
              <p className="text-xs text-white/50">Tasks today</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
              <p className="text-2xl font-bold text-white">{agent.avgResponseTime}</p>
              <p className="text-xs text-white/50">Avg response</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
              <p className="text-2xl font-bold text-white">{agent.accuracy}%</p>
              <p className="text-xs text-white/50">Accuracy</p>
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2">
              <Activity className="h-4 w-4 text-violet-400" />
              <h4 className="text-sm font-semibold text-white">Recent Activity</h4>
            </div>
            <div className="space-y-2">
              {agent.recentActivity.map((activity, i) => (
                <motion.div
                  key={activity}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3"
                >
                  <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                  <p className="text-sm text-white/70">{activity}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h4 className="mb-4 text-sm font-semibold text-white">All Agents Overview</h4>
          <div className="space-y-4">
            {agentExamples.map((a) => {
              const s = statusStyles[a.status];
              return (
                <div
                  key={a.id}
                  className="flex items-center justify-between rounded-lg border border-white/5 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{a.name}</p>
                    <p className="text-xs text-white/40">{a.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">
                      {(liveStats[a.id] ?? a.tasksToday).toLocaleString()}
                    </p>
                    <div className="flex items-center justify-end gap-1">
                      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
                      <span className="text-xs text-white/40">{s.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-center text-xs text-white/30">
            Live demo · Simulated agent activity
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
