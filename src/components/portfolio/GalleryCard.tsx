"use client";

import Image from "next/image";
import { Heart } from "lucide-react";

import { getOptimizedImageUrl } from "@/lib/image-utils";

import type { GalleryImage } from "@/types/gallery";

type GalleryCardProps = {
  image: GalleryImage;
  onOpen: () => void;
};

export default function GalleryCard({
  image,
  onOpen,
}: GalleryCardProps) {
  return (
    <figure className="group mb-5 break-inside-avoid">
      <button
        type="button"
        onClick={onOpen}
        aria-label={
          image.caption
            ? `View photograph: ${image.caption}`
            : "View photograph"
        }
        className="block w-full cursor-zoom-in
          overflow-hidden rounded-lg bg-neutral-100
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-foreground"
      >
        <Image
          src={getOptimizedImageUrl(
            image.imageUrl,
            800
          )}
          alt={
            image.caption ||
            "Personal gallery photograph"
          }
          width={image.width}
          height={image.height}
          unoptimized
          loading="lazy"
          className="h-auto w-full
            transition-opacity duration-300
            group-hover:opacity-95"
        />
      </button>

      <figcaption
        className="flex items-start justify-between
          gap-3 px-0.5 pt-2"
      >
        {image.caption ? (
          <p className="text-xs leading-relaxed text-muted">
            {image.caption}
          </p>
        ) : (
          <span />
        )}

        <span
          className="flex shrink-0 items-center
            gap-1.5 text-xs text-muted"
        >
          <Heart size={13} strokeWidth={1.5} />

          <span className="tabular-nums">
            {image.likes}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}