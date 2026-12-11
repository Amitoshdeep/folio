"use client";

import LikeButton from "../shared/LikeButton";
import GalleryImageView from "@/components/portfolio/gallery/GalleryImageView";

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
          overflow-hidden rounded-lg
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-foreground"
      >
        <GalleryImageView
          key={image.imageUrl}
          src={image.imageUrl}
          alt={
            image.caption ||
            "Personal gallery photograph"
          }
          width={image.width}
          height={image.height}
          qualityWidth={800}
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

        <LikeButton
          id={image.id}
          initialLikes={image.likes}
        />
      </figcaption>
    </figure>
  );
}