"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable, formatDate } from "@/components/admin/data-table";
import { PublishedBadge } from "@/components/admin/status-badge";
import { AdminInput, AdminTextarea } from "@/components/admin/form-fields";
import { Button } from "@/components/ui/button";
import { Trash2, Pencil } from "lucide-react";
import type { BlogPost } from "@/lib/types";

type BlogForm = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  readTime: string;
  published: boolean;
};

const emptyForm: BlogForm = {
  slug: "",
  title: "",
  excerpt: "",
  category: "Guide",
  content: "",
  readTime: "5 min read",
  published: false,
};

export function BlogManager({ adminName }: { adminName?: string }) {
  const [posts, setPosts] = useState<(BlogPost & { _id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BlogForm>(emptyForm);

  const fetchPosts = useCallback(async () => {
    const res = await fetch("/api/admin/blogs");
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  function startEdit(post: BlogPost & { _id: string }) {
    setEditingId(post._id);
    setForm({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      content: post.content.join("\n\n"),
      readTime: post.readTime,
      published: post.published,
    });
    setShowForm(true);
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...form,
      content: form.content.split("\n\n").filter(Boolean),
    };

    if (editingId) {
      await fetch("/api/admin/blogs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...payload }),
      });
    } else {
      await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    resetForm();
    fetchPosts();
  }

  async function togglePublished(id: string, published: boolean) {
    await fetch("/api/admin/blogs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, published: !published }),
    });
    fetchPosts();
  }

  async function deletePost(id: string) {
    if (!confirm("Delete this blog post?")) return;
    await fetch(`/api/admin/blogs?id=${id}`, { method: "DELETE" });
    fetchPosts();
  }

  return (
    <AdminShell
      title="Blog Management"
      description="Create and publish blog posts"
      adminName={adminName}
    >
      <div className="mb-6 flex justify-end">
        <Button
          variant="gradient"
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
        >
          {showForm ? "Cancel" : "New Post"}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 space-y-4 rounded-2xl border border-border bg-card p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <AdminInput
              label="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <AdminInput
              label="Slug"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              required
              disabled={!!editingId}
            />
            <AdminInput
              label="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
            <AdminInput
              label="Read Time"
              value={form.readTime}
              onChange={(e) => setForm({ ...form, readTime: e.target.value })}
            />
          </div>
          <AdminInput
            label="Excerpt"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            required
          />
          <AdminTextarea
            label="Content (separate paragraphs with blank lines)"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
            rows={8}
          />
          <label className="flex items-center gap-2 text-sm text-foreground/80">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="rounded border-border"
            />
            Published
          </label>
          <Button type="submit" variant="gradient">
            {editingId ? "Update Post" : "Create Post"}
          </Button>
        </form>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
      ) : (
        <DataTable
          data={posts as unknown as Record<string, unknown>[]}
          keyField="_id"
          emptyMessage="No blog posts yet. Create your first post."
          columns={[
            { key: "title", header: "Title" },
            { key: "category", header: "Category" },
            { key: "slug", header: "Slug" },
            {
              key: "published",
              header: "Status",
              render: (item) => (
                <button onClick={() => togglePublished(item._id as string, item.published as boolean)}>
                  <PublishedBadge published={item.published as boolean} />
                </button>
              ),
            },
            {
              key: "createdAt",
              header: "Created",
              render: (item) => formatDate(item.createdAt as string),
            },
            {
              key: "actions",
              header: "",
              render: (item) => (
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(item as unknown as BlogPost & { _id: string })}
                    className="text-violet-400 hover:text-violet-300"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    onClick={() => deletePost(item._id as string)}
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
