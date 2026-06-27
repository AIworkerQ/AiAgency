"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate } from "@/components/admin/data-table";
import { StatusSelect } from "@/components/admin/status-select";
import {
  TablePagination,
  TableToolbar,
  useAdminTable,
} from "@/components/admin/table-toolbar";
import { adminFetch } from "@/lib/admin-fetch";
import { toast } from "@/lib/toast";
import { Trash2 } from "lucide-react";
import type { ProjectRequest, RequestStatus } from "@/lib/types";

type ProjectRecord = ProjectRequest & { _id: string };

export function ProjectRequestsManager({ adminName }: { adminName?: string }) {
  const [items, setItems] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const table = useAdminTable({
    data: items as unknown as Record<string, unknown>[],
    searchKeys: ["name", "company", "email", "industry", "challenge"],
    statusKey: "status",
  });

  const fetchItems = useCallback(async () => {
    try {
      const data = await adminFetch<ProjectRecord[]>("/api/admin/project-requests");
      setItems(data);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load project requests"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  async function updateStatus(id: string, status: RequestStatus) {
    try {
      await adminFetch("/api/admin/project-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      toast.success("Status updated");
      fetchItems();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    }
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this project request?")) return;
    try {
      await adminFetch(`/api/admin/project-requests?id=${id}`, {
        method: "DELETE",
      });
      toast.success("Project request deleted");
      fetchItems();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  }

  const expandedItem = items.find((i) => i._id === expanded);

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
          <TableToolbar
            search={table.search}
            onSearchChange={table.setSearch}
            searchPlaceholder="Search project requests..."
            statusFilter={table.statusFilter}
            onStatusFilterChange={table.setStatusFilter}
            showStatusFilter
            totalCount={table.totalCount}
          />

          <DataTable
            data={table.paginated}
            keyField="_id"
            emptyMessage="No project requests yet."
            columns={[
              { key: "name", header: "Name" },
              { key: "company", header: "Company" },
              { key: "email", header: "Email" },
              { key: "timeline", header: "Timeline" },
              { key: "budget", header: "Budget" },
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

          <TablePagination
            page={table.page}
            totalPages={table.totalPages}
            onPageChange={table.setPage}
          />

          {expandedItem && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="space-y-3 text-sm">
                <p>
                  <span className="text-muted">Challenge: </span>
                  {expandedItem.challenge}
                </p>
                {expandedItem.requirements && (
                  <p>
                    <span className="text-muted">Requirements: </span>
                    {expandedItem.requirements}
                  </p>
                )}
                {expandedItem.notes && (
                  <p>
                    <span className="text-muted">Notes: </span>
                    {expandedItem.notes}
                  </p>
                )}
                {expandedItem.industry && (
                  <p>
                    <span className="text-muted">Industry: </span>
                    {expandedItem.industry}
                  </p>
                )}
                {expandedItem.employees && (
                  <p>
                    <span className="text-muted">Employees: </span>
                    {expandedItem.employees}
                  </p>
                )}
                {expandedItem.fileIds?.length > 0 && (
                  <p>
                    <span className="text-muted">Files: </span>
                    {expandedItem.fileIds.length} attached
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}
