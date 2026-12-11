import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  page: number;
  totalPages: number;
  basePath: string;
};

export default function Pagination({
  page,
  totalPages,
  basePath,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const linkClass =
    "flex items-center gap-1 hover:text-foreground transition-colors";

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between border-t border-border pt-6 font-mono text-sm text-muted"
    >
      {page > 1 ? (
        <Link
          href={`${basePath}?page=${page - 1}`}
          className={linkClass}
        >
          <ChevronLeft size={16} />
          Previous
        </Link>
      ) : (
        <span className="flex items-center gap-1 opacity-40">
          <ChevronLeft size={16} />
          Previous
        </span>
      )}

      <span>
        Page {page} of {totalPages}
      </span>

      {page < totalPages ? (
        <Link
          href={`${basePath}?page=${page + 1}`}
          className={linkClass}
        >
          Next
          <ChevronRight size={16} />
        </Link>
      ) : (
        <span className="flex items-center gap-1 opacity-40">
          Next
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  );
}