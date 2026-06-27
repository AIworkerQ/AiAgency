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
import type { ContactRequest, RequestStatus } from "@/lib/types";

type ContactRecord = ContactRequest & { _id: string };

export function ContactRequestsManager({ adminName }: { adminName?: string }) {
  const [items, setItems] = useState<ContactRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const table = useAdminTable({
    data: items as unknown as Record<string, unknown>[],
    searchKeys: ["name", "email", "subject", "message"],
    statusKey: "status",
  });

  const fetchItems = useCallback(async () => {
    try {
      const data = await adminFetch<ContactRecord[]>("/api/admin/contact-requests");
      setItems(data);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load contact requests"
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
      await adminFetch("/api/admin/contact-requests", {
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
    if (!confirm("Delete this contact request?")) return;
    try {
      await adminFetch(`/api/admin/contact-requests?id=${id}`, {
        method: "DELETE",
      });
      toast.success("Contact request deleted");
      fetchItems();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  }

  return (
    <AdminShell
      title="Contact Requests"
      description="General inquiries from your website"
      adminName={adminName}
    >
      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
      ) : (
        <>
          <TableToolbar
            search={table.search}
            onSearchChange={table.setSearch}
            searchPlaceholder="Search contacts..."
            statusFilter={table.statusFilter}
            onStatusFilterChange={table.setStatusFilter}
            showStatusFilter
            totalCount={table.totalCount}
          />

          <DataTable
            data={table.paginated}
            keyField="_id"
            emptyMessage="No contact requests yet."
            columns={[
              { key: "name", header: "Name" },
              { key: "email", header: "Email" },
              { key: "subject", header: "Subject" },
              {
                key: "message",
                header: "Message",
                className: "max-w-xs truncate",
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
                  <button
                    onClick={() => deleteItem(item._id as string)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="size-4" />
                  </button>
                ),
              },
            ]}
          />

          <TablePagination
            page={table.page}
            totalPages={table.totalPages}
            onPageChange={table.setPage}
          />
        </>
      )}
    </AdminShell>
  );
}
