import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type {
  GalleryPagination as Pagination,
  GalleryStatus,
} from "@/types/gallery";

type GalleryPaginationProps = {
  pagination: Pagination;
  status: GalleryStatus;
};

export default function GalleryPagination({
  pagination,
  status,
}: GalleryPaginationProps) {
  const {
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
  } = pagination;

  if (totalPages <= 1) return null;

  function buildUrl(page: number) {
    const params = new URLSearchParams();

    if (status !== "all") {
      params.set("status", status);
    }

    params.set("page", String(page));

    return `/admin/gallery?${params.toString()}`;
  }

  const buttonClass =
    "inline-flex items-center gap-1 rounded-md " +
    "border border-border px-3 py-2 text-xs";

  return (
    <nav
      aria-label="Gallery pagination"
      className="flex items-center justify-between gap-2"
    >
      {hasPreviousPage ? (
        <Link
          href={buildUrl(currentPage - 1)}
          className={`${buttonClass} hover:bg-neutral-100`}
        >
          <ChevronLeft size={14} />
          Previous
        </Link>
      ) : (
        <span className={`${buttonClass} opacity-40`}>
          <ChevronLeft size={14} />
          Previous
        </span>
      )}

      <p className="text-xs text-muted">
        Page {currentPage} of {totalPages}
      </p>

      {hasNextPage ? (
        <Link
          href={buildUrl(currentPage + 1)}
          className={`${buttonClass} hover:bg-neutral-100`}
        >
          Next
          <ChevronRight size={14} />
        </Link>
      ) : (
        <span className={`${buttonClass} opacity-40`}>
          Next
          <ChevronRight size={14} />
        </span>
      )}
    </nav>
  );
}