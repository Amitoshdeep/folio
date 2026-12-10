import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BlogNotFound() {
  return (
    <div className="flex flex-col gap-5 py-16">
      <span className="font-mono text-sm text-muted">
        ERROR 404
      </span>

      <h1 className="text-2xl font-semibold sm:text-3xl">
        Blog not found.
      </h1>

      <p className="text-muted">
        This article may have been moved, unpublished,
        or never existed.
      </p>

      <Link
        href="/blogs"
        className="flex w-fit items-center gap-2 font-mono text-sm text-muted hover:text-foreground transition-colors"
      >
        <ArrowLeft size={16} />
        Back to blogs
      </Link>
    </div>
  );
}
