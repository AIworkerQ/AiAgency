"use client";

import Link from "next/link";
import { Menu, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/admin/theme-toggle";

interface AdminHeaderProps {
  title: string;
  description?: string;
  onMenuClick: () => void;
  adminName?: string;
}

export function AdminHeader({
  title,
  description,
  onMenuClick,
  adminName,
}: AdminHeaderProps) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 text-muted hover:bg-foreground/5 lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">{title}</h1>
            {description && (
              <p className="text-sm text-muted">{description}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {adminName && (
            <Link
              href="/admin/settings"
              className="hidden rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-foreground/5 hover:text-foreground sm:inline"
            >
              {adminName}
            </Link>
          )}
          <ThemeToggle />
          <Button variant="ghost" size="icon-sm" onClick={handleLogout}>
            <LogOut className="size-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
