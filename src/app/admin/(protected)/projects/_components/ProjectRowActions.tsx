"use client";

import Link from "next/link";
import { useState, useTransition } from "react";

import {
  Star,
  Pencil,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import {
  deleteProject,
  setProjectFeatured,
} from "@/actions/projects";

type ProjectRowActionsProps = {
  id: string;
  name: string;
  featured: boolean;
};

export default function ProjectRowActions({
  id,
  name,
  featured,
}: ProjectRowActionsProps) {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleFeatured() {
    setError("");

    startTransition(async () => {
      try {
        const result = await setProjectFeatured(
          id,
          !featured
        );

        if (result.message) {
          setError(result.message);
        }
      } catch {
        setError("Unable to update project.");
      }
    });
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${name}" permanently? This cannot be undone.`
    );

    if (!confirmed) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await deleteProject(id);

        if (result.message) {
          setError(result.message);
        }
      } catch {
        setError("Unable to delete project.");
      }
    });
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-end gap-1">
        {isPending && (
          <LoaderCircle
            size={14}
            className="animate-spin text-muted"
          />
        )}

        <button
          type="button"
          disabled={isPending}
          title={
            featured
              ? "Remove from featured"
              : "Feature project"
          }
          aria-label={
            featured
              ? `Unfeature ${name}`
              : `Feature ${name}`
          }
          aria-pressed={featured}
          onClick={handleFeatured}
          className={`rounded p-2 transition-colors
            hover:bg-neutral-100 disabled:opacity-50 ${
              featured
                ? "text-amber-500"
                : "text-muted hover:text-foreground"
            }`}
        >
          <Star
            size={15}
            fill={featured ? "currentColor" : "none"}
          />
        </button>

        <Link
          href={`/admin/projects/${id}/edit`}
          title="Edit project"
          aria-label={`Edit ${name}`}
          className="rounded p-2 text-muted
            hover:bg-neutral-100 hover:text-foreground"
        >
          <Pencil size={15} />
        </Link>

        <button
          type="button"
          disabled={isPending}
          title="Delete project"
          aria-label={`Delete ${name}`}
          onClick={handleDelete}
          className="rounded p-2 text-muted
            hover:bg-red-50 hover:text-red-600
            disabled:opacity-50"
        >
          <Trash2 size={15} />
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="max-w-40 text-right text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}