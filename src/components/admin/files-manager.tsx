"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate, formatFileSize } from "@/components/admin/data-table";
import { adminFetch } from "@/lib/admin-fetch";
import { Trash2, Download } from "lucide-react";
import type { UploadedFile } from "@/lib/types";

type UploadedFileRecord = UploadedFile & { _id: string };

export function FilesManager({ adminName }: { adminName?: string }) {
  const [files, setFiles] = useState<UploadedFileRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFiles = useCallback(async () => {
    try {
      setError("");
      const data = await adminFetch<UploadedFileRecord[]>("/api/admin/uploads");
      setFiles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load files");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  async function deleteFile(id: string) {
    if (!confirm("Delete this file record?")) return;
    await adminFetch(`/api/admin/uploads?id=${id}`, { method: "DELETE" });
    fetchFiles();
  }

  return (
    <AdminShell
      title="Uploaded Files"
      description="Files submitted with leads and project requests"
      adminName={adminName}
    >
      {error && (
        <div className="mb-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
      ) : (
        <DataTable
          data={files as unknown as Record<string, unknown>[]}
          keyField="_id"
          emptyMessage="No uploaded files yet."
          columns={[
            { key: "originalName", header: "File Name" },
            { key: "mimeType", header: "Type" },
            {
              key: "size",
              header: "Size",
              render: (item) => formatFileSize(item.size as number),
            },
            {
              key: "leadId",
              header: "Lead",
              render: (item) => (item.leadId as string) ?? "—",
              className: "max-w-[100px] truncate font-mono text-xs",
            },
            {
              key: "projectRequestId",
              header: "Project",
              render: (item) => (item.projectRequestId as string) ?? "—",
              className: "max-w-[100px] truncate font-mono text-xs",
            },
            {
              key: "uploadedAt",
              header: "Uploaded",
              render: (item) => formatDate(item.uploadedAt as string),
            },
            {
              key: "actions",
              header: "",
              render: (item) => (
                <div className="flex gap-2">
                  <a
                    href={item.path as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-400 hover:text-violet-300"
                  >
                    <Download className="size-4" />
                  </a>
                  <button
                    onClick={() => deleteFile(item._id as string)}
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
