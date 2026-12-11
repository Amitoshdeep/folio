import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getAllBlogs } from "@/queries/blogs";
import BlogCard from "@/components/portfolio/blogs/BlogCard";
import Pagination from "@/components/portfolio/shared/Pagination";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Thoughts, experiments and things I've learned along the way.",
};

type BlogsPageProps = {
  searchParams: Promise<{
    page?: string | string[];
  }>;
};

export default function BlogsPage({
  searchParams,
}: BlogsPageProps) {
  return (
    <section className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">
          Blogs
        </h1>

        <p className="text-base text-muted sm:text-xl">
          Thoughts, experiments and things I&apos;ve
          learned along the way.
        </p>
      </div>

      <Suspense fallback={<BlogsSkeleton />}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function BlogList({
  searchParams,
}: BlogsPageProps) {
  const params = await searchParams;

  const page =
    typeof params.page === "string"
      ? Number(params.page)
      : 1;

  const { blogs, pagination } = await getAllBlogs(page);

  if (!pagination.total) {
    return (
      <p className="font-mono text-sm text-muted">
        Nothing here yet. Something is brewing...
      </p>
    );
  }

  if (pagination.page > pagination.totalPages) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-muted">
          No blogs found on this page.
        </p>

        <Link
          href="/blogs"
          className="font-mono text-sm underline"
        >
          Back to first page
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {blogs.map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>
      
      <div className="mt-auto">
        <Pagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          basePath="/blogs"
          />
      </div>
    </>
  );
}

function BlogsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-pulse">
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="flex flex-col gap-4 border border-border p-5"
        >
          <div className="h-5 w-2/3 bg-neutral-200" />
          <div className="h-4 w-full bg-neutral-200" />
          <div className="h-4 w-3/4 bg-neutral-200" />
          <div className="h-3 w-1/2 bg-neutral-200 mt-2" />
        </div>
      ))}
    </div>
  );
}
