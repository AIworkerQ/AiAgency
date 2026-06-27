"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate } from "@/components/admin/data-table";
import { Trash2 } from "lucide-react";
import type { ProjectRequest, RequestStatus } from "@/lib/types";

const statusOptions = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "closed", label: "Closed" },
];

export function ProjectRequestsManager({ adminName }: { adminName?: string }) {
  const [items, setItems] = useState<ProjectRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    const res = await fetch("/api/admin/project-requests");
    const data = await res.json();
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  async function updateStatus(id: string, status: RequestStatus) {
    await fetch("/api/admin/project-requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchItems();
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this project request?")) return;
    await fetch(`/api/admin/project-requests?id=${id}`, { method: "DELETE" });
    fetchItems();
  }

  return (
    <AdminShell
      title="Project Requests"
      description="Consultation and project inquiries"
      adminName={adminName}
    >
      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
      ) : (
        <div className="space-y-4">
          <DataTable
            data={items as unknown as Record<string, unknown>[]}
            keyField="_id"
            emptyMessage="No project requests yet."
            columns={[
              { key: "name", header: "Name" },
              { key: "company", header: "Company" },
              { key: "email", header: "Email" },
              { key: "timeline", header: "Timeline" },
              { key: "budget", header: "Budget" },
              {
                key: "status",
                header: "Status",
                render: (item) => (
                  <select
                    value={item.status as string}
                    onChange={(e) =>
                      updateStatus(item._id as string, e.target.value as RequestStatus)
                    }
                    className="rounded-lg border border-border bg-transparent px-2 py-1 text-xs"
                  >
                    {statusOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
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
                      className="text-xs text-violet-400 hover:text-violet-300"
                    >
                      {expanded === item._id ? "Hide" : "View"}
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

          {expanded && (
            <div className="rounded-2xl border border-border bg-card p-6">
              {(() => {
                const item = items.find(
                  (i) => String((i as { _id?: string })._id) === expanded
                );
                if (!item) return null;
                return (
                  <div className="space-y-3 text-sm">
                    <p>
                      <span className="text-muted">Challenge: </span>
                      {item.challenge}
                    </p>
                    {item.notes && (
                      <p>
                        <span className="text-muted">Notes: </span>
                        {item.notes}
                      </p>
                    )}
                    {item.industry && (
                      <p>
                        <span className="text-muted">Industry: </span>
                        {item.industry}
                      </p>
                    )}
                    {item.employees && (
                      <p>
                        <span className="text-muted">Employees: </span>
                        {item.employees}
                      </p>
                    )}
                    {item.fileIds?.length > 0 && (
                      <p>
                        <span className="text-muted">Files: </span>
                        {item.fileIds.length} attached
                      </p>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}
