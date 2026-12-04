import { Suspense } from "react";
import Link from "next/link";
import { Plus, Pencil, ArrowUpRight, Search } from "lucide-react";
import { getAdminBlogs } from "@/queries/admin-blogs";
import { BlogPageProps } from "@/types/global";

export default function AdminBlogsPage({
  searchParams,
}: BlogPageProps) {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Blogs.
          </h1>
          <p className="text-sm text-muted">
            Write, edit and manage your articles.
          </p>
        </div>

        <Link
          href="/admin/blogs/new"
          className="flex shrink-0 items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm text-background transition-opacity hover:opacity-80"
        >
          <Plus size={16} />
          New blog
        </Link>
      </div>

      <Suspense fallback={<BlogsSkeleton />}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function BlogList({
  searchParams,
}: BlogPageProps) {
  const params = await searchParams;

  const search =
    typeof params.search === "string"
      ? params.search.trim().slice(0, 100)
      : "";

  const status =
    params.status === "published" ||
    params.status === "draft"
      ? params.status
      : "all";

  const { blogs } = await getAdminBlogs({
    search,
    status,
  });

  const hasFilters = search !== "" || status !== "all";
  if (blogs.length === 0) {
    return (
      <div className="space-y-6">
        <BlogFilters search={search} status={status} />

        <div className="space-y-3 rounded-lg border border-dashed border-neutral-300 py-12 text-center">
          <p className="text-sm font-medium">
            {hasFilters ? "No matching blogs." : "No blogs yet."}
          </p>

          <p className="text-xs text-muted">
            {hasFilters
              ? "Try adjusting your search or filters."
              : "Your next great idea starts here."}
          </p>

          <Link
            href={hasFilters ? "/admin/blogs" : "/admin/blogs/new"}
            className="inline-block text-sm underline underline-offset-4"
          >
            {hasFilters ? "Clear filters" : "Write your first blog"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <BlogFilters search={search} status={status} />

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 text-xs text-muted">
            <tr>
              <th className="py-3 pr-4 font-normal">Title</th>
              <th className="py-3 pr-4 font-normal">Status</th>
              <th className="py-3 pr-4 font-normal">Updated</th>
              <th className="py-3 text-right font-normal">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-200">
            {blogs.map((blog) => (
              <tr key={blog._id.toString()}>
                <td className="py-4 pr-4">
                  <div className="space-y-1">
                    <Link
                      href={`/admin/blogs/${blog._id}/edit`}
                      className="font-medium hover:underline"
                    >
                      {blog.title}
                    </Link>
                    <p className="text-xs text-muted">
                      {blog.readingTime} min read
                    </p>
                  </div>
                </td>

                <td className="py-4 pr-4">
                  <span
                    className={`whitespace-nowrap rounded-full px-2 py-1 text-xs ${
                      blog.published
                        ? "bg-green-50 text-green-700"
                        : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {blog.published ? "Published" : "Draft"}
                  </span>
                </td>

                <td className="whitespace-nowrap py-4 pr-4 text-xs text-muted">
                  {new Date(blog.updatedAt).toLocaleDateString(
                    "en-GB",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "Asia/Kolkata",
                    }
                  )}
                </td>

                <td className="py-4">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/blogs/${blog._id}/edit`}
                      aria-label={`Edit ${blog.title}`}
                      title="Edit blog"
                      className="text-muted hover:text-foreground"
                    >
                      <Pencil size={15} />
                    </Link>

                    {blog.published && (
                      <Link
                        href={`/blogs/${blog.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${blog.title}`}
                        title="View published blog"
                        className="text-muted hover:text-foreground"
                      >
                        <ArrowUpRight size={16} />
                      </Link>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted">
        Showing {blogs.length} {blogs.length === 1 ? "blog" : "blogs"}
      </p>
    </div>
  );
}

function BlogsSkeleton() {
  return (
    <div
      className="animate-pulse space-y-4"
      aria-busy="true"
      aria-label="Loading blogs"
    >
      <div className="h-8 border-b border-neutral-200" />

      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-4 border-b border-neutral-200 py-4"
        >
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-neutral-200" />
            <div className="h-3 w-16 rounded bg-neutral-200" />
          </div>

          <div className="h-5 w-16 rounded bg-neutral-200" />
          <div className="h-3 w-20 rounded bg-neutral-200" />
          <div className="h-4 w-8 rounded bg-neutral-200" />
        </div>
      ))}
    </div>
  );
}

function BlogFilters({
  search,
  status,
}: {
  search: string;
  status: string;
}) {
  return (
    <form
      action="/admin/blogs"
      method="GET"
      className="flex flex-wrap items-center gap-3"
    >
      <div className="relative min-w-40 flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          name="search"
          defaultValue={search}
          placeholder="Search blogs..."
          aria-label="Search blogs"
          maxLength={100}
          className="w-full rounded-md border border-neutral-200 bg-transparent py-2 pl-9 pr-3 text-sm outline-none focus:border-neutral-400"
        />
      </div>

      <select
        name="status"
        defaultValue={status}
        aria-label="Publication status"
        className="rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm outline-none"
      >
        <option value="all">All statuses</option>
        <option value="published">Published</option>
        <option value="draft">Drafts</option>
      </select>

      <button
        type="submit"
        className="cursor-pointer rounded-md bg-foreground px-4 py-2 text-sm text-background transition-opacity hover:opacity-80"
      >
        Filter
      </button>

      {(search || status !== "all") && (
        <Link
          href="/admin/blogs"
          className="text-xs text-muted hover:text-foreground"
        >
          Reset
        </Link>
      )}
    </form>
  );
}