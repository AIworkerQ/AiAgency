"use client";

import { useState } from "react";
import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminHeader } from "@/components/admin/header";

interface AdminShellProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  adminName?: string;
}

export function AdminShell({
  children,
  title,
  description,
  adminName,
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex flex-1 flex-col lg:ml-0">
        <AdminHeader
          title={title}
          description={description}
          onMenuClick={() => setSidebarOpen(true)}
          adminName={adminName}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
