"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate } from "@/components/admin/data-table";
import { PublishedBadge } from "@/components/admin/status-badge";
import { AdminInput, AdminTextarea } from "@/components/admin/form-fields";
import { Button } from "@/components/ui/button";
import { Trash2, Pencil } from "lucide-react";
import type { CaseStudy } from "@/lib/types";

type CaseStudyForm = {
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string;
  metric: string;
  metricLabel: string;
  published: boolean;
};

const emptyForm: CaseStudyForm = {
  company: "",
  industry: "",
  challenge: "",
  solution: "",
  results: "",
  metric: "",
  metricLabel: "",
  published: false,
};

export function CaseStudiesManager({ adminName }: { adminName?: string }) {
  const [studies, setStudies] = useState<(CaseStudy & { _id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CaseStudyForm>(emptyForm);

  const fetchStudies = useCallback(async () => {
    const res = await fetch("/api/admin/case-studies");
    const data = await res.json();
    setStudies(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchStudies();
  }, [fetchStudies]);

  function startEdit(study: CaseStudy & { _id: string }) {
    setEditingId(study._id);
    setForm({
      company: study.company,
      industry: study.industry,
      challenge: study.challenge,
      solution: study.solution,
      results: study.results.join("\n"),
      metric: study.metric,
      metricLabel: study.metricLabel,
      published: study.published,
    });
    setShowForm(true);
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...form,
      results: form.results.split("\n").filter(Boolean),
    };

    if (editingId) {
      await fetch("/api/admin/case-studies", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...payload }),
      });
    } else {
      await fetch("/api/admin/case-studies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    resetForm();
    fetchStudies();
  }

  async function togglePublished(id: string, published: boolean) {
    await fetch("/api/admin/case-studies", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, published: !published }),
    });
    fetchStudies();
  }

  async function deleteStudy(id: string) {
    if (!confirm("Delete this case study?")) return;
    await fetch(`/api/admin/case-studies?id=${id}`, { method: "DELETE" });
    fetchStudies();
  }

  return (
    <AdminShell
      title="Case Studies"
      description="Manage client success stories"
      adminName={adminName}
    >
      <div className="mb-6 flex justify-end">
        <Button
          variant="gradient"
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
        >
          {showForm ? "Cancel" : "New Case Study"}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 space-y-4 rounded-2xl border border-border bg-card p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <AdminInput
              label="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
            />
            <AdminInput
              label="Industry"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              required
            />
            <AdminInput
              label="Key Metric"
              value={form.metric}
              onChange={(e) => setForm({ ...form, metric: e.target.value })}
              required
            />
            <AdminInput
              label="Metric Label"
              value={form.metricLabel}
              onChange={(e) => setForm({ ...form, metricLabel: e.target.value })}
              required
            />
          </div>
          <AdminTextarea
            label="Challenge"
            value={form.challenge}
            onChange={(e) => setForm({ ...form, challenge: e.target.value })}
            required
          />
          <AdminTextarea
            label="Solution"
            value={form.solution}
            onChange={(e) => setForm({ ...form, solution: e.target.value })}
            required
          />
          <AdminTextarea
            label="Results (one per line)"
            value={form.results}
            onChange={(e) => setForm({ ...form, results: e.target.value })}
            required
          />
          <label className="flex items-center gap-2 text-sm text-foreground/80">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="rounded border-border"
            />
            Published
          </label>
          <Button type="submit" variant="gradient">
            {editingId ? "Update" : "Create"}
          </Button>
        </form>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
      ) : (
        <DataTable
          data={studies as unknown as Record<string, unknown>[]}
          keyField="_id"
          emptyMessage="No case studies yet."
          columns={[
            { key: "company", header: "Company" },
            { key: "industry", header: "Industry" },
            { key: "metric", header: "Metric" },
            {
              key: "published",
              header: "Status",
              render: (item) => (
                <button
                  onClick={() =>
                    togglePublished(item._id as string, item.published as boolean)
                  }
                >
                  <PublishedBadge published={item.published as boolean} />
                </button>
              ),
            },
            {
              key: "createdAt",
              header: "Created",
              render: (item) => formatDate(item.createdAt as string),
            },
            {
              key: "actions",
              header: "",
              render: (item) => (
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      startEdit(item as unknown as CaseStudy & { _id: string })
                    }
                    className="text-violet-400 hover:text-violet-300"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    onClick={() => deleteStudy(item._id as string)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ),
            },
          ]}
        />
      )}
    </AdminShell>
  );
}
