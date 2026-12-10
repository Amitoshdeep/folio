"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Images,
  LoaderCircle,
} from "lucide-react";

import GalleryCard from "./GalleryCard";
import GalleryLightbox from "./GalleryLightbox";

import type {
  GalleryImage,
  GalleryPagination,
} from "@/types/gallery";

type GalleryGridProps = {
  initialImages: GalleryImage[];
  initialPagination: GalleryPagination;
};

type GalleryResponse = {
  images: GalleryImage[];
  pagination: GalleryPagination;
};

export default function GalleryGrid({
  initialImages,
  initialPagination,
}: GalleryGridProps) {
  const [images, setImages] =
    useState(initialImages);

  const [pagination, setPagination] =
    useState(initialPagination);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const sentinelRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (
      loadingRef.current ||
      !pagination.hasNextPage
    ) {
      return;
    }

    loadingRef.current = true;

    setLoading(true);
    setError("");

    try {
      const nextPage = pagination.currentPage + 1;

      const response = await fetch(
        `/api/gallery?page=${nextPage}`
      );

      if (!response.ok) {
        throw new Error(
          "Unable to load more photographs."
        );
      }

      const result: GalleryResponse =
        await response.json();

      setImages((previous) => {
        const existingIds = new Set(
          previous.map((image) => image.id)
        );

        const newImages = result.images.filter(
          (image) => !existingIds.has(image.id)
        );

        return [...previous, ...newImages];
      });

      setPagination(result.pagination);
    } catch {
      setError("Unable to load more photographs.");
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [
    pagination.currentPage,
    pagination.hasNextPage,
  ]);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (
      !sentinel ||
      !pagination.hasNextPage ||
      error ||
      activeIndex !== null
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void loadMore();
        }
      },
      {
        rootMargin: "300px",
        threshold: 0,
      }
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [
    loadMore,
    pagination.hasNextPage,
    error,
    activeIndex,
  ]);

  if (images.length === 0) {
    return (
      <div
        className="flex flex-col items-center
          justify-center py-20 text-center"
      >
        <Images
          size={32}
          strokeWidth={1.25}
          className="mb-4 text-muted"
        />

        <p className="text-sm font-medium">
          Nothing here yet.
        </p>

        <p className="mt-1 text-xs text-muted">
          Little moments will find their way here.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Masonry gallery */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
        {images.map((image, index) => (
          <GalleryCard
            key={image.id}
            image={image}
            onOpen={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {/* Infinite scroll trigger */}
      {pagination.hasNextPage && (
        <div
          ref={sentinelRef}
          className="h-px"
          aria-hidden="true"
        />
      )}

      {/* Loading indicator */}
      {loading && (
        <div
          role="status"
          className="flex items-center justify-center
            gap-2 py-6 text-xs text-muted"
        >
          <LoaderCircle
            size={15}
            className="animate-spin"
          />

          Loading photographs...
        </div>
      )}

      {/* Retry */}
      {error && (
        <div
          role="alert"
          className="space-y-2 py-6 text-center"
        >
          <p className="text-xs text-muted">
            {error}
          </p>

          <button
            type="button"
            onClick={() => void loadMore()}
            disabled={loading}
            className="text-xs underline
              underline-offset-4"
          >
            Try again
          </button>
        </div>
      )}

      {/* End of gallery */}
      {!pagination.hasNextPage && (
        <div className="flex items-center gap-4 py-8">
          <div className="h-px flex-1 bg-border" />

          <p className="text-xs text-muted">
            More moments to come.
          </p>

          <div className="h-px flex-1 bg-border" />
        </div>
      )}

      {/* Lightbox */}
      {activeIndex !== null && (
        <GalleryLightbox
          images={images}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </div>
  );
}