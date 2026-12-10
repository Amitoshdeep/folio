import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import {
  getAdminGalleryImages,
  getAdminGalleryStats,
} from "@/queries/admin-gallery";

import type {
  GalleryPageProps,
  GalleryStatus,
} from "@/types/gallery";

import GalleryList from "./_components/GalleryList";
import GalleryFilters from "./_components/GalleryFilters";
import GalleryPagination from "./_components/GalleryPagination";
import GallerySkeleton from "./_components/GallerySkeleton";

async function GalleryContent({
  searchParams,
}: GalleryPageProps) {
  const params = await searchParams;

  const status: GalleryStatus =
    params.status === "published" ||
    params.status === "draft"
      ? params.status
      : "all";

  const page =
    typeof params.page === "string"
      ? Number(params.page)
      : 1;

  const [stats, result] = await Promise.all([
    getAdminGalleryStats(),
    getAdminGalleryImages({ status, page }),
  ]);

  const statCards = [
    {
      label: "Total images",
      value: stats.totalImages,
    },
    {
      label: "Published",
      value: stats.publishedImages,
    },
    {
      label: "Drafts",
      value: stats.draftImages,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-border p-4"
          >
            <p className="text-xs text-muted">
              {stat.label}
            </p>

            <p className="mt-2 text-2xl font-semibold
              tracking-tight tabular-nums"
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center
        justify-between gap-3"
      >
        <GalleryFilters status={status} />

        <span className="text-xs text-muted">
          {result.pagination.totalImages} photographs
        </span>
      </div>

      {/* Images */}
      <GalleryList images={result.images} />

      {/* Pagination */}
      <GalleryPagination
        pagination={result.pagination}
        status={status}
      />
    </div>
  );
}

export default function AdminGalleryPage(
  props: GalleryPageProps
) {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Gallery
          </h1>

          <p className="mt-1 text-sm text-muted">
            Manage your personal photographs.
          </p>
        </div>

        <Link
          href="/admin/gallery/new"
          className="inline-flex items-center gap-2
            rounded-md bg-foreground px-4 py-2
            text-sm text-background
            transition-opacity hover:opacity-90"
        >
          <Plus size={16} />
          Add image
        </Link>
      </header>

      <Suspense fallback={<GallerySkeleton />}>
        <GalleryContent {...props} />
      </Suspense>
    </div>
  );
}