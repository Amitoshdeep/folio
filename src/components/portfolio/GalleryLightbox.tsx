"use client";

import {
  useEffect,
  useRef,
} from "react";

import type { TouchEvent } from "react";

import Image from "next/image";

import {
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
} from "lucide-react";

import { getOptimizedImageUrl } from "@/lib/image-utils";

import type { GalleryImage } from "@/types/gallery";

type GalleryLightboxProps = {
  images: GalleryImage[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export default function GalleryLightbox({
  images,
  activeIndex,
  onIndexChange,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const image = images[activeIndex];

  const hasPrevious = activeIndex > 0;
  const hasNext = activeIndex < images.length - 1;

  // Open dialog and lock background scrolling.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;

      previousFocus?.focus({
        preventScroll: true,
      });
    };
  }, []);

  function previous() {
    if (hasPrevious) {
      onIndexChange(activeIndex - 1);
    }
  }

  function next() {
    if (hasNext) {
      onIndexChange(activeIndex + 1);
    }
  }

  function handleTouchStart(
    event: TouchEvent<HTMLDivElement>
  ) {
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  }

  function handleTouchEnd(
    event: TouchEvent<HTMLDivElement>
  ) {
    const start = touchStart.current;

    touchStart.current = null;

    if (!start || !event.changedTouches[0]) {
      return;
    }

    const deltaX =
      event.changedTouches[0].clientX - start.x;

    const deltaY =
      event.changedTouches[0].clientY - start.y;

    if (
      Math.abs(deltaX) < 50 ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) {
      return;
    }

    if (deltaX < 0) {
      next();
    } else {
      previous();
    }
  }

  if (!image) return null;

  const controlClass =
    "flex size-10 shrink-0 items-center " +
    "justify-center rounded-full text-white/70 " +
    "transition-colors hover:bg-white/10 " +
    "hover:text-white disabled:opacity-20 " +
    "disabled:pointer-events-none";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Gallery image viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (!dialogRef.current?.open) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          previous();
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();
          next();
        }
      }}
      className="fixed inset-0 m-0 h-dvh
        max-h-none w-screen max-w-none
        overflow-hidden border-0 bg-neutral-950/95
        p-0 text-white backdrop:bg-black/80"
    >
      <div
        className="flex h-full flex-col"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        {/* Header */}
        <header
          className="flex shrink-0 items-center
            justify-between px-4 py-3 sm:px-6"
        >
          <span
            aria-live="polite"
            className="text-xs tabular-nums text-white/50"
          >
            {activeIndex + 1} / {images.length}
          </span>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close image viewer"
            className={controlClass}
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </header>

        {/* Main image area */}
        <div
          className="relative flex min-h-0 flex-1
            items-center justify-center gap-2
            px-3 sm:gap-5 sm:px-6"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStart.current = null;
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          {/* Previous */}
          <button
            type="button"
            onClick={previous}
            disabled={!hasPrevious}
            aria-label="Previous image"
            className={`${controlClass}
              absolute left-2 z-10 bg-black/30
              sm:static sm:bg-transparent`}
          >
            <ChevronLeft
              size={26}
              strokeWidth={1.5}
            />
          </button>

          {/* Photograph */}
          <div
            className="flex h-full min-w-0 flex-1
              touch-pan-y items-center justify-center"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClose();
              }
            }}
          >
            <Image
              key={image.id}
              src={getOptimizedImageUrl(
                image.imageUrl,
                1800
              )}
              alt={
                image.caption ||
                "Personal gallery photograph"
              }
              width={image.width}
              height={image.height}
              unoptimized
              loading="eager"
              draggable={false}
              className="max-h-full max-w-full
                h-auto w-auto select-none
                rounded-sm object-contain"
            />
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={next}
            disabled={!hasNext}
            aria-label="Next image"
            className={`${controlClass}
              absolute right-2 z-10 bg-black/30
              sm:static sm:bg-transparent`}
          >
            <ChevronRight
              size={26}
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Footer */}
        <footer
          className="flex shrink-0 flex-col
            items-center gap-3 px-6 py-5"
        >
          {image.caption && (
            <p
              className="max-w-xl text-center
                text-sm leading-relaxed text-white/80"
            >
              {image.caption}
            </p>
          )}

          <span
            className="flex items-center gap-2
              text-xs text-white/50"
          >
            <Heart size={16} strokeWidth={1.5} />

            <span className="tabular-nums">
              {image.likes}
            </span>
          </span>
        </footer>
      </div>
    </dialog>
  );
}