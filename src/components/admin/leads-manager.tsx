"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate } from "@/components/admin/data-table";
import { AdminInput } from "@/components/admin/form-fields";
import { StatusSelect } from "@/components/admin/status-select";
import {
  TablePagination,
  TableToolbar,
  useAdminTable,
} from "@/components/admin/table-toolbar";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/lib/admin-fetch";
import { toast } from "@/lib/toast";
import { Trash2 } from "lucide-react";
import type { Lead, RequestStatus } from "@/lib/types";

type LeadRecord = Lead & { _id: string };

export function LeadsManager({ adminName }: { adminName?: string }) {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    source: "manual",
  });

  const table = useAdminTable({
    data: leads as unknown as Record<string, unknown>[],
    searchKeys: ["name", "email", "company", "source", "projectType"],
    statusKey: "status",
  });

  const fetchLeads = useCallback(async () => {
    try {
      const data = await adminFetch<LeadRecord[]>("/api/admin/leads");
      setLeads(data);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load leads"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  async function updateStatus(id: string, status: RequestStatus) {
    try {
      await adminFetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      toast.success("Status updated");
      fetchLeads();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    }
  }

  async function deleteLead(id: string) {
    if (!confirm("Delete this lead?")) return;
    try {
      await adminFetch(`/api/admin/leads?id=${id}`, { method: "DELETE" });
      toast.success("Lead deleted");
      fetchLeads();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await adminFetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm({ name: "", email: "", company: "", source: "manual" });
      setShowForm(false);
      toast.success("Lead created");
      fetchLeads();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Create failed");
    }
  }

  const expandedLead = leads.find((l) => l._id === expanded);

  return (
    <AdminShell title="Leads" description="Manage incoming leads" adminName={adminName}>
      <div className="mb-6 flex justify-end">
        <Button variant="gradient" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Add Lead"}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="mb-6 grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2"
        >
          <AdminInput
            label="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <AdminInput
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <AdminInput
            label="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
          <AdminInput
            label="Source"
            value={form.source}
            onChange={(e) => setForm({ ...form, source: e.target.value })}
          />
          <div className="sm:col-span-2">
            <Button type="submit" variant="gradient">
              Save Lead
            </Button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
      ) : (
        <div className="space-y-4">
          <TableToolbar
            search={table.search}
            onSearchChange={table.setSearch}
            searchPlaceholder="Search leads..."
            statusFilter={table.statusFilter}
            onStatusFilterChange={table.setStatusFilter}
            showStatusFilter
            totalCount={table.totalCount}
          />

          <DataTable
            data={table.paginated}
            keyField="_id"
            emptyMessage="No leads found."
            columns={[
              { key: "name", header: "Name" },
              { key: "email", header: "Email" },
              { key: "company", header: "Company" },
              {
                key: "projectType",
                header: "Project Type",
                className: "max-w-[140px] truncate",
              },
              { key: "budget", header: "Budget" },
              { key: "source", header: "Source" },
              {
                key: "fileIds",
                header: "Files",
                render: (item) => {
                  const count = (item.fileIds as string[])?.length ?? 0;
                  return count > 0 ? `${count} file(s)` : "—";
                },
              },
              {
                key: "status",
                header: "Status",
                render: (item) => (
                  <StatusSelect
                    value={item.status as RequestStatus}
                    onChange={(status) =>
                      updateStatus(item._id as string, status)
                    }
                  />
                ),
              },
              {
                key: "createdAt",
                header: "Date",
                render: (item) => formatDate(item.createdAt as string),
              },
              {
                key: "actions",
                header: "",
                render: (item) => (
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setExpanded(
                          expanded === item._id ? null : (item._id as string)
                        )
                      }
                      className="text-xs text-primary hover:text-accent"
                    >
                      {expanded === item._id ? "Hide" : "View"}
                    </button>
                    <button
                      onClick={() => deleteLead(item._id as string)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                ),
              },
            ]}
          />

          <TablePagination
            page={table.page}
            totalPages={table.totalPages}
            onPageChange={table.setPage}
          />

          {expandedLead && (
            <div className="rounded-2xl border border-border bg-card p-6 text-sm">
              <p>
                <span className="text-muted">Challenge: </span>
                {expandedLead.challenge}
              </p>
              {expandedLead.requirements && (
                <p className="mt-2">
                  <span className="text-muted">Requirements: </span>
                  {expandedLead.requirements}
                </p>
              )}
              {expandedLead.notes && (
                <p className="mt-2">
                  <span className="text-muted">Notes: </span>
                  {expandedLead.notes}
                </p>
              )}
              <p className="mt-2">
                <span className="text-muted">Timeline: </span>
                {expandedLead.timeline}
              </p>
              {expandedLead.phone && (
                <p className="mt-2">
                  <span className="text-muted">Phone: </span>
                  {expandedLead.phone}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}
