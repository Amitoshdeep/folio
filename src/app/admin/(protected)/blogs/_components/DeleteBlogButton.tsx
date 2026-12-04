"use client";

import { useState, useTransition } from "react";
import { Trash2, LoaderCircle } from "lucide-react";
import { deleteBlog } from "@/actions/blogs";

type DeleteBlogButtonProps = {
  id: string;
  title: string;
};

export default function DeleteBlogButton({
  id,
  title,
}: DeleteBlogButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    const confirmed = window.confirm(
      `Permanently delete "${title}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    setError(null);

    startTransition(async () => {
      try {
        const result = await deleteBlog(id);

        if (result.message) {
          setError(result.message);
        }
      } catch {
        setError("Unable to delete blog. Please try again.");
      }
    });
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        title="Delete blog"
        aria-label={`Delete ${title}`}
        aria-busy={isPending}
        className="inline-flex cursor-pointer items-center
          justify-center rounded-md p-2 text-muted
          transition-colors hover:bg-red-50 hover:text-red-600
          disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? (
          <LoaderCircle size={16} className="animate-spin" />
        ) : (
          <Trash2 size={16} />
        )}
      </button>

      {error && (
        <p
          role="alert"
          className="mt-1 max-w-48 text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}