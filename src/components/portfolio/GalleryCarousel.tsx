"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import GalleryLightbox from "./GalleryLightbox";

import { getOptimizedImageUrl } from "@/lib/image-utils";

import type { GalleryImage } from "@/types/gallery";

type GalleryCarouselProps = {
  images: GalleryImage[];
};

export default function GalleryCarousel({
  images,
}: GalleryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] =
    useState(false);

  const [canScrollRight, setCanScrollRight] =
    useState(false);

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    function updateScrollState() {
      if (!container) return;

      const {
        scrollLeft,
        scrollWidth,
        clientWidth,
      } = container;

      setCanScrollLeft(scrollLeft > 2);

      setCanScrollRight(
        scrollLeft + clientWidth < scrollWidth - 2
      );
    }

    updateScrollState();

    container.addEventListener(
      "scroll",
      updateScrollState,
      { passive: true }
    );

    const observer = new ResizeObserver(
      updateScrollState
    );

    observer.observe(container);

    return () => {
      container.removeEventListener(
        "scroll",
        updateScrollState
      );

      observer.disconnect();
    };
  }, [images.length]);

  function scroll(direction: "left" | "right") {
    const container = scrollRef.current;

    if (!container) return;

    const firstItem =
      container.firstElementChild as HTMLElement | null;

    if (!firstItem) return;

    const gap =
      parseFloat(
        getComputedStyle(container).columnGap
      ) || 0;

    const distance =
      firstItem.getBoundingClientRect().width + gap;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    container.scrollBy({
      left:
        direction === "left"
          ? -distance
          : distance,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  if (images.length === 0) return null;

  const controlClass =
    "flex size-7 items-center justify-center " +
    "rounded-md text-muted transition-colors " +
    "hover:bg-neutral-100 hover:text-foreground " +
    "disabled:pointer-events-none disabled:opacity-25";

  return (
    <section
      aria-labelledby="homepage-gallery-heading"
      className="min-w-0 space-y-4"
    >
      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2
          id="homepage-gallery-heading"
          className="text-lg font-semibold tracking-tight"
        >
          Gallery
        </h2>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Previous photograph"
              className={controlClass}
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Next photograph"
              className={controlClass}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1
              text-xs text-muted transition-colors
              hover:text-foreground"
          >
            View all
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Photographs */}
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="Latest gallery photographs"
        className="flex min-w-0 snap-x snap-mandatory
          gap-3 overflow-x-auto overscroll-x-contain
          rounded-lg outline-none
          focus-visible:ring-1 focus-visible:ring-foreground
          scrollbar-none
          [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={
              image.caption
                ? `View photograph: ${image.caption}`
                : "View photograph"
            }
            className="group relative aspect-square
              w-37.5 shrink-0 snap-start
              cursor-zoom-in overflow-hidden rounded-lg
              bg-neutral-100 sm:w-42
              focus-visible:ring-2
              focus-visible:ring-inset
              focus-visible:ring-foreground"
          >
            <Image
              src={getOptimizedImageUrl(
                image.imageUrl,
                400
              )}
              alt={
                image.caption ||
                "Personal gallery photograph"
              }
              fill
              unoptimized
              loading="lazy"
              sizes="(max-width: 640px) 150px, 168px"
              className="object-cover transition-transform
                duration-300
                motion-safe:group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {activeIndex !== null && (
        <GalleryLightbox
          images={images}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  );
}