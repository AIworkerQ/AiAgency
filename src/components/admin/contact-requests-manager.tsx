"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate } from "@/components/admin/data-table";
import { Trash2 } from "lucide-react";
import type { ContactRequest, RequestStatus } from "@/lib/types";

const statusOptions = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "closed", label: "Closed" },
];

export function ContactRequestsManager({ adminName }: { adminName?: string }) {
  const [items, setItems] = useState<ContactRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    const res = await fetch("/api/admin/contact-requests");
    const data = await res.json();
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  async function updateStatus(id: string, status: RequestStatus) {
    await fetch("/api/admin/contact-requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchItems();
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this contact request?")) return;
    await fetch(`/api/admin/contact-requests?id=${id}`, { method: "DELETE" });
    fetchItems();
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
        <DataTable
          data={items as unknown as Record<string, unknown>[]}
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
      )}
    </AdminShell>
  );
}
