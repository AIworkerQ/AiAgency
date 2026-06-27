"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate } from "@/components/admin/data-table";
import { PublishedBadge } from "@/components/admin/status-badge";
import { AdminInput, AdminTextarea } from "@/components/admin/form-fields";
import { Button } from "@/components/ui/button";
import { Trash2, Pencil, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";

type TestimonialForm = {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  metric: string;
  metricLabel: string;
  published: boolean;
};

const emptyForm: TestimonialForm = {
  name: "",
  role: "",
  company: "",
  quote: "",
  rating: 5,
  metric: "",
  metricLabel: "",
  published: false,
};

export function TestimonialsManager({ adminName }: { adminName?: string }) {
  const [items, setItems] = useState<(Testimonial & { _id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TestimonialForm>(emptyForm);

  const fetchItems = useCallback(async () => {
    const res = await fetch("/api/admin/testimonials");
    const data = await res.json();
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  function startEdit(item: Testimonial & { _id: string }) {
    setEditingId(item._id);
    setForm({
      name: item.name,
      role: item.role ?? "",
      company: item.company ?? "",
      quote: item.quote,
      rating: item.rating,
      metric: item.metric ?? "",
      metricLabel: item.metricLabel ?? "",
      published: item.published,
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

    if (editingId) {
      await fetch("/api/admin/testimonials", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...form }),
      });
    } else {
      await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    resetForm();
    fetchItems();
  }

  async function togglePublished(id: string, published: boolean) {
    await fetch("/api/admin/testimonials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, published: !published }),
    });
    fetchItems();
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/admin/testimonials?id=${id}`, { method: "DELETE" });
    fetchItems();
  }

  return (
    <AdminShell
      title="Testimonials"
      description="Manage client testimonials"
      adminName={adminName}
    >
      <div className="mb-6 flex justify-end">
        <Button
          variant="gradient"
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
        >
          {showForm ? "Cancel" : "Add Testimonial"}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 space-y-4 rounded-2xl border border-border bg-card p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <AdminInput
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <AdminInput
              label="Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
            <AdminInput
              label="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
            <AdminInput
              label="Rating (1-5)"
              type="number"
              min={1}
              max={5}
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: parseInt(e.target.value) || 5 })
              }
            />
            <AdminInput
              label="Key Metric (optional)"
              value={form.metric}
              onChange={(e) => setForm({ ...form, metric: e.target.value })}
              placeholder="e.g. 70%"
            />
            <AdminInput
              label="Metric Label (optional)"
              value={form.metricLabel}
              onChange={(e) => setForm({ ...form, metricLabel: e.target.value })}
              placeholder="e.g. fewer support tickets"
            />
          </div>
          <AdminTextarea
            label="Quote"
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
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
          data={items as unknown as Record<string, unknown>[]}
          keyField="_id"
          emptyMessage="No testimonials yet."
          columns={[
            { key: "name", header: "Name" },
            { key: "company", header: "Company" },
            {
              key: "quote",
              header: "Quote",
              className: "max-w-xs truncate",
            },
            {
              key: "rating",
              header: "Rating",
              render: (item) => (
                <span className="flex items-center gap-1 text-amber-400">
                  <Star className="size-3 fill-current" />
                  {item.rating as number}
                </span>
              ),
            },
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
                      startEdit(item as unknown as Testimonial & { _id: string })
                    }
                    className="text-violet-400 hover:text-violet-300"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    onClick={() => deleteItem(item._id as string)}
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
