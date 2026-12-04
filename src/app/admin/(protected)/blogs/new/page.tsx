import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import BlogForm from "../_components/BlogForm";

export const metadata: Metadata = {
  title: "New Blog",
};

export default function NewBlogPage() {
  return (
    <section className="space-y-6">
      <Link
        href="/admin/blogs"
        className="inline-flex items-center gap-2
          font-mono text-xs text-muted hover:text-foreground"
      >
        <ArrowLeft size={14} />
        Back to blogs
      </Link>

      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          New blog.
        </h1>

        <p className="text-sm text-muted">
          Write, save a draft, or publish a new article.
        </p>
      </div>

      <BlogForm />
    </section>
  );
}