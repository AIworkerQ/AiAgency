"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminInput } from "@/components/admin/form-fields";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/lib/admin-fetch";
import { toast } from "@/lib/toast";
import { formatDate } from "@/components/admin/data-table";
import { Database, KeyRound, User } from "lucide-react";

interface AdminProfile {
  email: string;
  name: string;
  createdAt: string;
}

export function SettingsManager({ adminName }: { adminName?: string }) {
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    adminFetch<AdminProfile>("/api/admin/settings")
      .then(setProfile)
      .catch(() => toast.error("Failed to load settings"))
      .finally(() => setLoading(false));
  }, []);

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setSaving(true);
    try {
      await adminFetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });
      toast.success("Password updated successfully");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update password"
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell
      title="Settings"
      description="Manage your admin account"
      adminName={adminName}
    >
      {loading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
          <div className="h-64 animate-pulse rounded-2xl border border-border bg-card" />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/15">
                <User className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">Profile</h2>
                <p className="text-sm text-muted">Your admin account details</p>
              </div>
            </div>

            <dl className="mt-6 space-y-4">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Name
                </dt>
                <dd className="mt-1 text-foreground">
                  {profile?.name ?? adminName ?? "Admin"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Email
                </dt>
                <dd className="mt-1 text-foreground">{profile?.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Member since
                </dt>
                <dd className="mt-1 text-foreground">
                  {profile?.createdAt
                    ? formatDate(profile.createdAt)
                    : "—"}
                </dd>
              </div>
            </dl>
          </div>

          <form
            onSubmit={handlePasswordChange}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/15">
                <KeyRound className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">Change Password</h2>
                <p className="text-sm text-muted">Update your login credentials</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <AdminInput
                label="Current Password"
                type="password"
                value={form.currentPassword}
                onChange={(e) =>
                  setForm({ ...form, currentPassword: e.target.value })
                }
                required
                autoComplete="current-password"
              />
              <AdminInput
                label="New Password"
                type="password"
                value={form.newPassword}
                onChange={(e) =>
                  setForm({ ...form, newPassword: e.target.value })
                }
                required
                minLength={8}
                autoComplete="new-password"
              />
              <AdminInput
                label="Confirm New Password"
                type="password"
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                required
                minLength={8}
                autoComplete="new-password"
              />
            </div>

            <Button
              type="submit"
              variant="gradient"
              className="mt-6"
              disabled={saving}
            >
              {saving ? "Updating..." : "Update Password"}
            </Button>
          </form>

          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/15">
                <Database className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">System</h2>
                <p className="text-sm text-muted">Environment configuration</p>
              </div>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-foreground/[0.02] p-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Database
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  MongoDB — configured via MONGODB_URI
                </dd>
              </div>
              <div className="rounded-xl border border-border bg-foreground/[0.02] p-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Session
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  JWT cookie — 8 hour expiry
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
