"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/shared/form-field";
import { BudgetSelector, TimelineSelector } from "@/components/leads/option-selectors";
import { FileUpload } from "@/components/leads/file-upload";
import { CalendlyPlaceholder } from "@/components/leads/calendly-placeholder";
import {
  FORM_STEPS,
  industryOptions,
  initialLeadFormData,
  projectTypeOptions,
  type LeadFormData,
} from "@/lib/lead-types";
import { cn } from "@/lib/utils";
import { toast } from "@/lib/toast";

export function MultiStepLeadForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<LeadFormData>(initialLeadFormData);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField<K extends keyof LeadFormData>(key: K, value: LeadFormData[K]) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError("");
  }

  function validateStep(current: number): boolean {
    switch (current) {
      case 1:
        if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
          setError("Please fill in your name, email, and company.");
          return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          setError("Please enter a valid email address.");
          return false;
        }
        return true;
      case 2:
        if (!formData.challenge.trim() || !formData.projectType) {
          setError("Please describe your challenge and select a project type.");
          return false;
        }
        return true;
      case 3:
        if (!formData.budget || !formData.timeline) {
          setError("Please select both a budget range and timeline.");
          return false;
        }
        return true;
      default:
        return true;
    }
  }

  function goNext() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, FORM_STEPS.length));
  }

  function goBack() {
    setError("");
    setStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep(step)) return;

    setIsSubmitting(true);
    setError("");

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== "files") payload.append(key, String(value));
      });
      files.forEach((file) => payload.append("files", file));

      const response = await fetch("/api/leads", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok) {
        const msg = result.error ?? "Something went wrong. Please try again.";
        setError(msg);
        toast.error("Submission failed", msg);
        return;
      }

      toast.success("Request submitted!", "Redirecting to confirmation...");

      const params = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        leadId: result.leadId,
      });
      router.push(`/contact/success?${params.toString()}`);
    } catch {
      const msg = "Network error. Please check your connection and try again.";
      setError(msg);
      toast.error("Network error", msg);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <nav aria-label="Form progress">
        <ol className="flex items-center gap-2 sm:gap-4">
          {FORM_STEPS.map((s, index) => {
            const isActive = step === s.id;
            const isComplete = step > s.id;
            return (
              <li key={s.id} className="flex flex-1 items-center gap-2">
                <div className="flex flex-1 flex-col items-center gap-1.5">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors",
                      isActive && "bg-violet-600 text-white",
                      isComplete && "bg-emerald-600/80 text-white",
                      !isActive && !isComplete && "bg-card-hover text-muted-subtle"
                    )}
                  >
                    {isComplete ? "✓" : s.id}
                  </div>
                  <span
                    className={cn(
                      "hidden text-center text-xs sm:block",
                      isActive ? "font-medium text-foreground" : "text-muted-subtle"
                    )}
                  >
                    {s.title}
                  </span>
                </div>
                {index < FORM_STEPS.length - 1 && (
                  <div
                    className={cn(
                      "mb-5 hidden h-px flex-1 sm:block",
                      isComplete ? "bg-emerald-600/50" : "bg-card-hover"
                    )}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {step === 1 && (
            <>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Contact Details</h2>
                <p className="mt-1 text-sm text-muted-subtle">
                  Tell us who you are so we can follow up quickly.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  label="Full Name"
                  name="name"
                  required
                  placeholder="John Smith"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                />
                <FormField
                  label="Job Title"
                  name="jobTitle"
                  placeholder="CEO, CTO, Operations Manager..."
                  value={formData.jobTitle}
                  onChange={(e) => updateField("jobTitle", e.target.value)}
                />
              </div>
              <FormField
                label="Business Email"
                name="email"
                type="email"
                required
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
              />
              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  label="Company"
                  name="company"
                  required
                  placeholder="Acme Inc."
                  value={formData.company}
                  onChange={(e) => updateField("company", e.target.value)}
                />
                <FormField
                  label="Phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Project Requirements</h2>
                <p className="mt-1 text-sm text-muted-subtle">
                  Help us understand what you want to build.
                </p>
              </div>
              <FormField
                label="Project Type"
                name="projectType"
                as="select"
                required
                placeholder="Select project type"
                options={projectTypeOptions}
                value={formData.projectType}
                onChange={(e) => updateField("projectType", e.target.value)}
              />
              <FormField
                label="Industry"
                name="industry"
                as="select"
                placeholder="Select your industry"
                options={industryOptions}
                value={formData.industry}
                onChange={(e) => updateField("industry", e.target.value)}
              />
              <FormField
                label="Current Challenge"
                name="challenge"
                as="textarea"
                required
                placeholder="What problem are you trying to solve with AI?"
                value={formData.challenge}
                onChange={(e) => updateField("challenge", e.target.value)}
              />
              <FormField
                label="Project Requirements"
                name="requirements"
                as="textarea"
                placeholder="Describe features, integrations, data sources, or success criteria..."
                rows={5}
                value={formData.requirements}
                onChange={(e) => updateField("requirements", e.target.value)}
              />
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Budget & Timeline</h2>
                <p className="mt-1 text-sm text-muted-subtle">
                  This helps us recommend the right scope and approach.
                </p>
              </div>
              <BudgetSelector
                value={formData.budget}
                onChange={(value) => updateField("budget", value)}
              />
              <TimelineSelector
                value={formData.timeline}
                onChange={(value) => updateField("timeline", value)}
              />
            </>
          )}

          {step === 4 && (
            <>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Finalize Your Request</h2>
                <p className="mt-1 text-sm text-muted-subtle">
                  Upload supporting files and optionally book a call.
                </p>
              </div>
              <FileUpload files={files} onChange={setFiles} />
              <FormField
                label="Additional Notes"
                name="notes"
                as="textarea"
                placeholder="Anything else we should know..."
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
              />
              <CalendlyPlaceholder />
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
        {step > 1 ? (
          <Button type="button" variant="outline" onClick={goBack} disabled={isSubmitting}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        ) : (
          <div />
        )}

        {step < FORM_STEPS.length ? (
          <Button type="button" variant="gradient" onClick={goNext}>
            Continue
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button type="submit" variant="gradient" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Request Free Consultation
                <Send className="h-4 w-4" />
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
