"use client";

import { useState, useTransition } from "react";
import Link from "next/link";

import {
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";

import {
  deleteGalleryImage,
  setGalleryImagePublished,
} from "@/actions/gallery";

type GalleryRowActionsProps = {
  id: string;
  published: boolean;
};

export default function GalleryRowActions({
  id,
  published,
}: GalleryRowActionsProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function handlePublish() {
    setError("");

    startTransition(async () => {
      try {
        const result = await setGalleryImagePublished(
          id,
          !published
        );

        setError(result.message ?? "");
      } catch {
        setError("Unable to update photograph.");
      }
    });
  }

  function handleDelete() {
    const confirmed = window.confirm(
      "Delete this photograph from your gallery?"
    );

    if (!confirmed) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await deleteGalleryImage(id);

        setError(result.message ?? "");
      } catch {
        setError("Unable to delete photograph.");
      }
    });
  }

  const buttonClass =
    "rounded-md p-2 text-muted transition-colors " +
    "hover:bg-neutral-100 hover:text-foreground " +
    "disabled:opacity-50";

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1">
        {pending ? (
          <LoaderCircle
            size={16}
            className="animate-spin text-muted"
          />
        ) : (
          <>
            <Link
              href={`/admin/gallery/${id}/edit`}
              title="Edit photograph"
              aria-label="Edit photograph"
              className={buttonClass}
            >
              <Pencil size={15} />
            </Link>

            <button
              type="button"
              onClick={handlePublish}
              title={published ? "Unpublish" : "Publish"}
              aria-label={published ? "Unpublish" : "Publish"}
              className={buttonClass}
            >
              {published ? (
                <EyeOff size={15} />
              ) : (
                <Eye size={15} />
              )}
            </button>

            <button
              type="button"
              onClick={handleDelete}
              title="Delete photograph"
              aria-label="Delete photograph"
              className={`${buttonClass} hover:text-red-600`}
            >
              <Trash2 size={15} />
            </button>
          </>
        )}
      </div>

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}