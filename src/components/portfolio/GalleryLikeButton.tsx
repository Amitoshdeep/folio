"use client";

import { Heart } from "lucide-react";

import { useGalleryLike } from "@/hooks/useGalleryLike";

type GalleryLikeButtonProps = {
  id: string;
  initialLikes: number;
  variant?: "default" | "lightbox";
};

export default function GalleryLikeButton({
  id,
  initialLikes,
  variant = "default",
}: GalleryLikeButtonProps) {
  const {
    liked,
    likes,
    pending,
    toggleLike,
  } = useGalleryLike(id, initialLikes);

  const isLightbox = variant === "lightbox";

  return (
    <button
      type="button"
      disabled={pending}
      aria-pressed={liked}
      aria-label={
        liked
          ? `Unlike photograph, ${likes} likes`
          : `Like photograph, ${likes} likes`
      }
      onClick={() => void toggleLike()}
      className={`group/like inline-flex shrink-0
        cursor-pointer items-center gap-1.5
        rounded-sm text-xs transition-colors
        focus-visible:outline-2
        focus-visible:outline-offset-4
        disabled:cursor-default ${
          liked
            ? "text-red-500"
            : isLightbox
              ? "text-white/50 hover:text-red-400"
              : "text-muted hover:text-red-500"
        }`}
    >
      <Heart
        size={isLightbox ? 17 : 14}
        strokeWidth={1.5}
        fill={liked ? "currentColor" : "none"}
        className="transition-transform duration-200
          motion-safe:group-active/like:scale-125"
      />

      <span className="tabular-nums">
        {likes}
      </span>
    </button>
  );
}