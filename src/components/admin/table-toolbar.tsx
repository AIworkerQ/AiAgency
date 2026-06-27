"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { adminInputStyles } from "@/components/admin/form-fields";
import { cn } from "@/lib/utils";
import type { RequestStatus } from "@/lib/types";
import { REQUEST_STATUS_OPTIONS } from "@/lib/types";

interface UseAdminTableOptions<T> {
  data: T[];
  searchKeys: (keyof T)[];
  statusKey?: keyof T;
  pageSize?: number;
}

export function useAdminTable<T extends Record<string, unknown>>({
  data,
  searchKeys,
  statusKey,
  pageSize = 10,
}: UseAdminTableOptions<T>) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | "all">("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return data.filter((item) => {
      const matchesSearch =
        !query ||
        searchKeys.some((key) =>
          String(item[key] ?? "")
            .toLowerCase()
            .includes(query)
        );

      const matchesStatus =
        !statusKey ||
        statusFilter === "all" ||
        item[statusKey] === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [data, search, searchKeys, statusFilter, statusKey]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage, pageSize]);

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusFilter(value: RequestStatus | "all") {
    setStatusFilter(value);
    setPage(1);
  }

  return {
    search,
    setSearch: handleSearch,
    statusFilter,
    setStatusFilter: handleStatusFilter,
    page: currentPage,
    setPage,
    totalPages,
    filtered,
    paginated,
    totalCount: filtered.length,
    hasStatusFilter: Boolean(statusKey),
  };
}

interface TableToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  statusFilter?: RequestStatus | "all";
  onStatusFilterChange?: (value: RequestStatus | "all") => void;
  showStatusFilter?: boolean;
  totalCount?: number;
  className?: string;
}

export function TableToolbar({
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  statusFilter = "all",
  onStatusFilterChange,
  showStatusFilter = false,
  totalCount,
  className,
}: TableToolbarProps) {
  return (
    <div
      className={cn(
        "mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="relative max-w-sm flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className={cn(adminInputStyles, "pl-10")}
        />
      </div>

      <div className="flex items-center gap-3">
        {typeof totalCount === "number" && (
          <span className="text-sm text-muted">
            {totalCount} result{totalCount !== 1 ? "s" : ""}
          </span>
        )}
        {showStatusFilter && onStatusFilterChange && (
          <select
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value as RequestStatus | "all")
            }
            className={cn(adminInputStyles, "w-auto cursor-pointer py-2")}
          >
            <option value="all">All statuses</option>
            {REQUEST_STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}

interface TablePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function TablePagination({
  page,
  totalPages,
  onPageChange,
}: TablePaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-4 flex items-center justify-between">
      <p className="text-sm text-muted">
        Page {page} of {totalPages}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-foreground/5 disabled:opacity-40"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-foreground/5 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
