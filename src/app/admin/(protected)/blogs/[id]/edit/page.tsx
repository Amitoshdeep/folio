import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

import { getAdminBlogById } from "@/queries/admin-blogs";
import { updateBlog } from "@/actions/blogs";

import BlogForm from "../../_components/BlogForm";

export const metadata: Metadata = {
  title: "Edit Blog",
};

type EditBlogPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function EditBlogContent({
  params,
}: EditBlogPageProps) {
  const { id } = await params;

  const blog = await getAdminBlogById(id);

  if (!blog) {
    notFound();
  }

  const updateBlogWithId = updateBlog.bind(null, id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center
        justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <span
            className={`rounded-full px-2.5 py-1
              font-mono text-xs ${
                blog.published
                  ? "bg-green-50 text-green-700"
                  : "bg-neutral-100 text-muted"
              }`}
          >
            {blog.published ? "Published" : "Draft"}
          </span>

          <span className="font-mono text-xs text-muted">
            Last updated{" "}
            {new Date(blog.updatedAt).toLocaleDateString(
              "en-GB",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "Asia/Kolkata",
              }
            )}
          </span>
        </div>

        {blog.published && (
          <Link
            href={`/blogs/${blog.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1
              font-mono text-xs text-muted
              hover:text-foreground"
          >
            View article
            <ArrowUpRight size={14} />
          </Link>
        )}
      </div>

      <BlogForm
        key={blog._id}
        action={updateBlogWithId}
        isPublished={blog.published}
        initialValues={{
          title: blog.title,
          slug: blog.slug,
          description: blog.description,
          content: blog.content,
        }}
      />
    </div>
  );
}

function EditBlogSkeleton() {
  return (
    <div
      className="animate-pulse space-y-6"
      aria-label="Loading blog"
    >
      <div className="h-6 w-48 rounded bg-neutral-200" />

      {[1, 2, 3].map((item) => (
        <div key={item} className="space-y-2">
          <div className="h-4 w-20 rounded bg-neutral-200" />
          <div
            className={`rounded-md bg-neutral-100 ${
              item === 3 ? "h-24" : "h-10"
            }`}
          />
        </div>
      ))}

      <div className="h-105 rounded-lg bg-neutral-100" />

      <div className="flex justify-end gap-2">
        <div className="h-10 w-28 rounded bg-neutral-200" />
        <div className="h-10 w-28 rounded bg-neutral-200" />
      </div>
    </div>
  );
}

export default function EditBlogPage({
  params,
}: EditBlogPageProps) {
  return (
    <section className="space-y-6">
      <Link
        href="/admin/blogs"
        className="inline-flex items-center gap-2
          font-mono text-xs text-muted
          hover:text-foreground"
      >
        <ArrowLeft size={14} />
        Back to blogs
      </Link>

      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Edit blog.
        </h1>

        <p className="text-sm text-muted">
          Update your article and manage its publication status.
        </p>
      </div>

      <Suspense fallback={<EditBlogSkeleton />}>
        <EditBlogContent params={params} />
      </Suspense>
    </section>
  );
}