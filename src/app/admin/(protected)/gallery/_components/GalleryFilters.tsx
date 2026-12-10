import Link from "next/link";

import type { GalleryStatus } from "@/types/gallery";

const filters: {
  label: string;
  value: GalleryStatus;
}[] = [
  { label: "All", value: "all" },
  { label: "Published", value: "published" },
  { label: "Drafts", value: "draft" },
];

export default function GalleryFilters({
  status,
}: {
  status: GalleryStatus;
}) {
  return (
    <div className="inline-flex flex-wrap gap-1
      rounded-lg border border-border p-1"
    >
      {filters.map((filter) => (
        <Link
          key={filter.value}
          href={
            filter.value === "all"
              ? "/admin/gallery"
              : `/admin/gallery?status=${filter.value}`
          }
          aria-current={
            status === filter.value ? "page" : undefined
          }
          className={`rounded-md px-3 py-1.5 text-xs
            transition-colors ${
              status === filter.value
                ? "bg-foreground text-background"
                : "text-muted hover:bg-neutral-100"
            }`}
        >
          {filter.label}
        </Link>
      ))}
    </div>
  );
}