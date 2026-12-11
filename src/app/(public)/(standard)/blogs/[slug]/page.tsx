  import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getBlogBySlug } from "@/queries/blogs";
import MarkdownRenderer from "@/components/ui/MarkdownRenderer";
import GalleryLikeButton from "@/components/portfolio/GalleryLikeButton";

type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog not found",
      robots: { index: false },
    };
  }

  return {
    title: blog.title,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
      type: "article",
      publishedTime: blog.publishedAt
        ? new Date(blog.publishedAt).toISOString()
        : undefined,
    },
  };
}

export default function BlogPage({
  params,
}: BlogPageProps) {
  return (
    <section className="flex flex-col gap-8">
      <Link
        href="/blogs"
        className="flex w-fit items-center gap-2 font-mono text-sm text-muted hover:text-foreground transition-colors"
      >
        <ArrowLeft size={16} />
        All blogs
      </Link>

      <Suspense fallback={<ArticleSkeleton />}>
        <BlogArticle params={params} />
      </Suspense>
    </section>
  );
}

async function BlogArticle({
  params,
}: BlogPageProps) {
  const { slug } = await params;

  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className="flex flex-col gap-4 border-b border-border pb-8">
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight">
          {blog.title}
        </h1>

        <p className="text-base text-muted leading-relaxed sm:text-xl">
          {blog.description}
        </p>

        <div className="flex items-center justify-between gap-3 font-mono text-sm text-muted/70">
          <span>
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
          <GalleryLikeButton id={blog._id} initialLikes={blog.likes ?? 0} variant="blog" />
        </div>
      </header>

      <MarkdownRenderer content={blog.content} />
    </article>
  );
}

function ArticleSkeleton() {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      <div className="h-10 w-3/4 bg-neutral-200" />
      <div className="h-5 w-full bg-neutral-200" />
      <div className="h-4 w-1/3 bg-neutral-200" />

      <div className="border-t border-border pt-8 flex flex-col gap-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="h-4 w-full bg-neutral-200"
          />
        ))}
      </div>
    </div>
  );
}
