import Image from "next/image";
import Link from "next/link";
import { Heart, Images, Plus } from "lucide-react";

import type { GalleryImage } from "@/types/gallery";

import GalleryRowActions from "./GalleryRowActions";

type GalleryListProps = {
  images: GalleryImage[];
};

export default function GalleryList({
  images,
}: GalleryListProps) {
  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center
        justify-center rounded-lg border border-dashed
        border-border px-6 py-16 text-center"
      >
        <Images
          size={32}
          strokeWidth={1.5}
          className="mb-4 text-muted"
        />

        <h3 className="text-sm font-medium">
          No photographs found
        </h3>

        <p className="mt-1 text-sm text-muted">
          Add a photograph or change your filter.
        </p>

        <Link
          href="/admin/gallery/new"
          className="mt-5 inline-flex items-center gap-2
            rounded-md border border-border
            px-3 py-2 text-xs hover:bg-neutral-100"
        >
          <Plus size={14} />
          Add photograph
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4
      sm:grid-cols-2 lg:grid-cols-3"
    >
      {images.map((image) => (
        <article
          key={image.id}
          className="overflow-hidden rounded-lg
            border border-border"
        >
          <div className="relative aspect-4/3 bg-neutral-100">
            <Image
              src={image.imageUrl}
              alt={image.caption || "Gallery photograph"}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw,
                (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />

            <span className="absolute left-2 top-2
              rounded-md bg-white/90 px-2 py-1
              text-[10px] font-medium text-neutral-800"
            >
              {image.published ? "Published" : "Draft"}
            </span>
          </div>

          <div className="space-y-3 p-3">
            <p className="truncate text-sm font-medium">
              {image.caption || "Untitled photograph"}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted">
                {new Date(image.createdAt).toLocaleDateString(
                  "en-IN",
                  {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }
                )}
              </span>

              <span className="flex items-center gap-1
                text-xs text-muted"
              >
                <Heart size={13} />
                {image.likes}
              </span>
            </div>

            <div className="border-t border-border pt-2">
              <GalleryRowActions
                id={image.id}
                published={image.published}
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}