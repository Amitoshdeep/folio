import Link from "next/link";
import buildPageUrl from "../_utils/buildPageUrl";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  pagination: {
    currentPage: number;
    totalPages: number;
    totalBlogs: number;
    limit: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
  search: string;
  status: string;
};

export default function BlogPagination({
  pagination,
  search,
  status,
}: PaginationProps) {
  const {
    currentPage,
    totalPages,
    totalBlogs,
    limit,
    hasNextPage,
    hasPreviousPage,
  } = pagination;

  const start = (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, totalBlogs);

  const buttonClass =
    "flex size-8 items-center justify-center rounded-md border border-neutral-200 transition-colors hover:bg-neutral-100";

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-4">
      <p className="text-xs text-muted">
        Showing {start}–{end} of {totalBlogs}{" "}
        {totalBlogs === 1 ? "blog" : "blogs"}
      </p>

      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="flex items-center gap-3"
        >
          {hasPreviousPage ? (
            <Link
              href={buildPageUrl(
                currentPage - 1,
                search,
                status
              )}
              className={buttonClass}
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </Link>
          ) : (
            <button
              disabled
              aria-label="Previous page"
              className={`${buttonClass} opacity-40`}
            >
              <ChevronLeft size={16} />
            </button>
          )}

          <span className="text-xs tabular-nums text-muted">
            {currentPage} / {totalPages}
          </span>

          {hasNextPage ? (
            <Link
              href={buildPageUrl(
                currentPage + 1,
                search,
                status
              )}
              className={buttonClass}
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </Link>
          ) : (
            <button
              disabled
              aria-label="Next page"
              className={`${buttonClass} opacity-40`}
            >
              <ChevronRight size={16} />
            </button>
          )}
        </nav>
      )}
    </div>
  );
}