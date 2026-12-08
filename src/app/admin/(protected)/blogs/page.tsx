import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { BlogPageProps } from "@/types/blog";
import BlogsSkeleton from "./_components/BlogsSkeleton";
import BlogList from "./_components/BlogList";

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

