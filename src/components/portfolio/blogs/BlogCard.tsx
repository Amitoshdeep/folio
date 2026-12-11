import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type BlogCardProps = {
  blog: {
    title: string;
    slug: string;
    description: string;
    publishedAt?: Date | string | null;
    readingTime: number;
  };
};

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group flex flex-col gap-3 border border-border p-5 hover:bg-neutral-100 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="line-clamp-2 text-lg font-medium">
          {blog.title}
        </h3>

        <ArrowUpRight
          size={16}
          className="shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>

      <p className="text-muted leading-relaxed line-clamp-3">
        {blog.description}
      </p>

      <span className="mt-auto pt-2 font-mono text-xs text-muted/70">
        {blog.publishedAt && (
          <>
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
          </>
        )}

        {blog.readingTime} min read
      </span>
    </Link>
  );
}