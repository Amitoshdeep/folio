import { Suspense } from "react";

import type { Metadata } from "next";

import { getGalleryImages } from "@/queries/gallery";

import GalleryGrid from "@/components/portfolio/gallery/GalleryGrid";
import GallerySkeleton from "@/components/portfolio/gallery/GallerySkeleton";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Little moments from life beyond the screen. A personal collection of photographs and memories.",
};

async function GalleryContent() {
  const { images, pagination } =
    await getGalleryImages(1);

  return (
    <GalleryGrid
      initialImages={images}
      initialPagination={pagination}
    />
  );
}

export default function GalleryPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Gallery
        </h1>

        <p className="text-sm leading-relaxed text-muted">
          Little moments from life beyond the screen.
        </p>
      </header>

      <Suspense fallback={<GallerySkeleton />}>
        <GalleryContent />
      </Suspense>
    </section>
  );
}