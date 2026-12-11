import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getLatestBlogs } from "@/queries/blogs";
import BlogCard from "../blogs/BlogCard";

export default async function LatestBlogs() {
  const blogs = await getLatestBlogs();

  if (!blogs.length) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-muted/70 font-mono text-lg">
          LATEST BLOGS
        </h2>

        <Link
          href="/blogs"
          className="flex items-center gap-1 font-mono text-sm text-muted/70 hover:text-foreground transition-colors"
        >
          View all
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {blogs.map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>
    </section>
  );
}