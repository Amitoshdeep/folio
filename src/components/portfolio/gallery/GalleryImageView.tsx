"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

import { getOptimizedImageUrl } from "@/lib/image-utils";

type GalleryImageViewProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  qualityWidth?: number;
  variant?: "natural" | "square" | "lightbox";
};

export default function GalleryImageView({
  src,
  alt,
  width,
  height,
  qualityWidth = 800,
  variant = "natural",
}: GalleryImageViewProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const isSquare = variant === "square";
  const isLightbox = variant === "lightbox";

  return (
    <div
      className={`relative overflow-hidden ${
        isSquare
          ? "aspect-square w-full"
          : isLightbox
            ? "flex h-full w-full items-center justify-center"
            : "w-full"
      } ${
        isLightbox
          ? "bg-transparent"
          : "bg-neutral-100"
      }`}
      style={
        variant === "natural"
          ? { aspectRatio: `${width} / ${height}` }
          : undefined
      }
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            isLightbox
              ? "bg-white/5"
              : "bg-neutral-200/50"
          } motion-safe:animate-pulse`}
        />
      )}

      {failed ? (
        <div
          role="img"
          aria-label={`${alt} — unavailable`}
          className="absolute inset-0 flex flex-col
            items-center justify-center gap-2 text-muted"
        >
          <ImageOff size={22} strokeWidth={1.5} />

          <span className="text-xs">
            Image unavailable
          </span>
        </div>
      ) : (
        <Image
          src={getOptimizedImageUrl(src, qualityWidth)}
          alt={alt}
          width={width}
          height={height}
          unoptimized
          draggable={false}
          loading={isLightbox ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`select-none motion-safe:transition-opacity
            motion-safe:duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            } ${
              isSquare
                ? "absolute inset-0 h-full w-full object-cover"
                : isLightbox
                  ? "h-auto w-auto max-h-full max-w-full object-contain"
                  : "h-auto w-full"
            }`}
        />
      )}
    </div>
  );
}