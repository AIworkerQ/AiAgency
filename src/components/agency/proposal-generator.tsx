"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Download, FileText, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { FormField } from "@/components/shared/form-field";
import {
  generateProposal,
  initialProposalData,
  proposalBudgets,
  proposalIndustries,
  proposalProjectTypes,
  proposalTimelines,
  type ProposalFormData,
} from "@/lib/agency";

export function ProposalGenerator() {
  const [formData, setFormData] = useState<ProposalFormData>(initialProposalData);
  const [proposal, setProposal] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function updateField<K extends keyof ProposalFormData>(
    key: K,
    value: ProposalFormData[K]
  ) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setProposal(generateProposal(formData));
  }

  async function copyToClipboard() {
    if (!proposal) return;
    await navigator.clipboard.writeText(proposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadProposal() {
    if (!proposal) return;
    const blob = new Blob([proposal], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AI-Proposal-${formData.companyName || "draft"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <GlassCard hover={false}>
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20">
            <FileText className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Project Details</h3>
            <p className="text-sm text-muted-subtle">
              Fill in your info to generate a tailored proposal.
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          <FormField
            label="Company Name"
            name="companyName"
            placeholder="Acme Corp"
            required
            value={formData.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
          />
          <FormField
            label="Contact Name"
            name="contactName"
            placeholder="Jane Smith"
            required
            value={formData.contactName}
            onChange={(e) => updateField("contactName", e.target.value)}
          />
          <FormField
            label="Industry"
            name="industry"
            as="select"
            options={proposalIndustries}
            required
            value={formData.industry}
            onChange={(e) => updateField("industry", e.target.value)}
          />
          <FormField
            label="Project Type"
            name="projectType"
            as="select"
            options={proposalProjectTypes}
            required
            value={formData.projectType}
            onChange={(e) => updateField("projectType", e.target.value)}
          />
          <FormField
            label="Main Challenge"
            name="challenge"
            as="textarea"
            placeholder="Describe the business problem you want to solve..."
            required
            rows={3}
            value={formData.challenge}
            onChange={(e) => updateField("challenge", e.target.value)}
          />
          <FormField
            label="Timeline"
            name="timeline"
            as="select"
            options={proposalTimelines}
            required
            value={formData.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
          />
          <FormField
            label="Budget Range"
            name="budget"
            as="select"
            options={proposalBudgets}
            required
            value={formData.budget}
            onChange={(e) => updateField("budget", e.target.value)}
          />
          <Button type="submit" variant="gradient" className="w-full">
            Generate Proposal
          </Button>
        </form>
      </GlassCard>

      <GlassCard hover={false}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Proposal Preview</h3>
          {proposal && (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                {copied ? (
                  <Check className="h-4 w-4 text-green-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button variant="outline" size="sm" onClick={downloadProposal}>
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {proposal ? (
            <motion.div
              key="proposal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-h-[600px] overflow-y-auto rounded-xl border border-border bg-surface p-6"
            >
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted-strong">
                {proposal}
              </pre>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex h-[400px] items-center justify-center rounded-xl border border-dashed border-border"
            >
              <div className="text-center">
                <FileText className="mx-auto mb-3 h-10 w-10 text-foreground/20" />
                <p className="text-sm text-muted-subtle">
                  Fill in the form and click Generate to preview your proposal.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
}
