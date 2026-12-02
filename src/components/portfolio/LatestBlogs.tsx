import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/utils/data";

export default function LatestBlogs() {
  const latestBlogs = blogs
    .filter((blog) => blog.published)
    .sort(
      (a, b) =>
        Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
    )
    .slice(0, 4);

  if (!latestBlogs.length) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-muted/70 font-mono text-lg">
          LATEST BLOGS
        </h2>

        <Link
          href="/blogs"
          className="flex items-center gap-1 font-mono text-sm
          text-muted/70 hover:text-foreground transition-colors"
        >
          View all
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {latestBlogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${blog.slug}`}
            className="group flex flex-col gap-3 border
            border-border p-5 hover:bg-neutral-100
            transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-medium">
                {blog.title}
              </h3>

              <ArrowUpRight
                size={16}
                className="shrink-0 text-muted/70
                transition-transform
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5"
              />
            </div>

            <p className="text-muted leading-relaxed">
              {blog.description}
            </p>

            <span className="mt-auto pt-2 font-mono text-xs text-muted/70">
              {new Date(blog.publishedAt).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                }
              )}
              {" · "}
              {blog.readingTime} min read
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}