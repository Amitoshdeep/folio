import { getAdminBlogs } from "@/queries/admin-blogs";
import type { BlogPageProps } from "@/types/blog";
import { redirect } from "next/navigation";
import buildPageUrl from "../_utils/buildPageUrl";
import BlogFilters from "./BlogFilters";
import Link from "next/link";
import { ArrowUpRight, Pencil } from "lucide-react";
import BlogPagination from "./BlogPagination";
import DeleteBlogButton from "./DeleteBlogButton";

export default async function BlogList({ searchParams }: BlogPageProps) {
  const params = await searchParams;

  const search =
    typeof params.search === "string"
      ? params.search.trim().slice(0, 100)
      : "";

  const status =
    params.status === "published" || params.status === "draft"
      ? params.status
      : "all";

  const requestedPage =
    typeof params.page === "string"
      ? Number(params.page)
      : 1;

  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const { blogs, pagination } = await getAdminBlogs({
    search,
    status,
    page,
  });

  const lastPage = Math.max(1, pagination.totalPages);

  if (page > lastPage) {
    redirect(buildPageUrl(lastPage, search, status));
  }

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
    <div className="space-y-6">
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
                    <DeleteBlogButton
                      id={blog._id.toString()}
                      title={blog.title}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <BlogPagination
        pagination={pagination}
        search={search}
        status={status}
      />
    </div>
  );
}