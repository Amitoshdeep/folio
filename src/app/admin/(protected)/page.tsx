import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  FilePlus,
  FolderPlus,
  UserRound,
} from "lucide-react";

import { getAdminSession } from "@/lib/authorization";
import {
  getDashboardStats,
  getRecentBlogs,
} from "@/queries/dashboard";

export default function AdminPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const session = await getAdminSession();

  if (!session) redirect("/admin/login");

  const [stats, { recentBlogs }] = await Promise.all([
    getDashboardStats(),
    getRecentBlogs(),
  ]);

  const statistics = [
    { label: "Total blogs", value: stats.totalBlogs },
    { label: "Published", value: stats.publishedBlogs },
    { label: "Drafts", value: stats.draftBlogs },
  ];

  const actions = [
    {
      label: "Write a blog",
      href: "/admin/blogs/new",
      icon: FilePlus,
    },
    {
      label: "Add project",
      href: "/admin/projects/new",
      icon: FolderPlus,
    },
    {
      label: "Edit profile",
      href: "/admin/profile",
      icon: UserRound,
    },
  ];

  return (
    <section className="flex flex-col gap-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Dashboard.
        </h1>
        <p className="text-sm text-muted">
          Manage your little corner of the internet.
        </p>
      </div>

      <p className="text-sm">
        Welcome back, {session.user?.name}.
      </p>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3">
        {statistics.map(({ label, value }) => (
          <div
            key={label}
            className="space-y-2 rounded-lg border border-neutral-200 p-4"
          >
            <p className="text-xs text-muted">{label}</p>
            <p className="text-2xl font-semibold tracking-tight tabular-nums">
              {String(value).padStart(2, "0")}
            </p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="space-y-3">
        <h2 className="text-sm font-medium">Quick actions</h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {actions.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 transition-colors hover:bg-neutral-100"
            >
              <div className="flex items-center justify-between">
                <Icon size={18} strokeWidth={1.5} />
                <ArrowUpRight
                  size={14}
                  className="text-muted"
                />
              </div>

              <span className="text-sm">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent blogs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium">Recent blogs</h2>

          <Link
            href="/admin/blogs"
            className="flex items-center gap-1 text-xs text-muted hover:text-foreground"
          >
            View all <ArrowUpRight size={12} />
          </Link>
        </div>

        {recentBlogs.length === 0 ? (
          <div className="rounded-lg border border-dashed border-neutral-300 py-8 text-center">
            <p className="text-sm text-muted">
              No blogs yet.
            </p>
            <Link
              href="/admin/blogs/new"
              className="mt-2 inline-block text-xs underline underline-offset-4"
            >
              Write your first blog
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {recentBlogs.map((blog) => (
              <Link
                key={blog._id.toString()}
                href={`/admin/blogs/${blog._id.toString()}/edit`}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0 space-y-1">
                  <p className="truncate text-sm font-medium">
                    {blog.title}
                  </p>
                  <p className="text-xs text-muted">
                    Updated{" "}
                    {new Date(blog.updatedAt).toLocaleDateString(
                      "en-GB",
                      {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        timeZone: "Asia/Kolkata",
                      }
                    )}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs ${
                      blog.published
                        ? "bg-green-50 text-green-700"
                        : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {blog.published ? "Published" : "Draft"}
                  </span>

                  <ArrowUpRight
                    size={14}
                    className="text-muted"
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function DashboardSkeleton() {
  return (
    <section
      className="flex animate-pulse flex-col gap-8"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <div className="space-y-3">
        <div className="h-8 w-40 rounded bg-neutral-200" />
        <div className="h-4 w-64 rounded bg-neutral-200" />
      </div>

      <div className="h-4 w-48 rounded bg-neutral-200" />

      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-24 rounded-lg bg-neutral-100"
          />
        ))}
      </div>

      <div className="space-y-3">
        <div className="h-4 w-24 rounded bg-neutral-200" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-lg bg-neutral-100"
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-4 w-24 rounded bg-neutral-200" />
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="h-12 rounded bg-neutral-100"
          />
        ))}
      </div>
    </section>
  );
}