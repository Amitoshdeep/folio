"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";

import { createBlog } from "@/actions/blogs";
import { generateSlug } from "@/lib/blog-utils";
import type { BlogActionState, BlogFormProps } from "@/types/global";

import MarkdownEditor from "./MarkdownEditor";

const initialState: BlogActionState = {};

const inputClass =
  "w-full rounded-md border border-border bg-transparent px-3 py-2 " +
  "text-sm outline-none transition-colors placeholder:text-muted " +
  "focus:border-foreground aria-invalid:border-red-500";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;

  return (
    <p className="text-xs text-red-600">
      {errors[0]}
    </p>
  );
}

export default function BlogForm({
  action = createBlog,
  initialValues,
  isPublished = false,
}: BlogFormProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );

  const isEditing = Boolean(initialValues);

  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [slug, setSlug] = useState(initialValues?.slug ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );
  const [content, setContent] = useState(
    initialValues?.content ?? ""
  );

  const [slugEdited, setSlugEdited] = useState(
    Boolean(initialValues)
  );

  function handleTitleChange(value: string) {
    setTitle(value);

    if (!slugEdited) {
      setSlug(generateSlug(value));
    }
  }

  return (
    <form action={formAction} className="space-y-6">
      {state.message && (
        <div
          role="alert"
          className="rounded-md border border-red-200
            bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.message}
        </div>
      )}

      <fieldset
        disabled={isPending}
        className="min-w-0 space-y-6 disabled:opacity-60"
      >
        {/* Title */}
        <div className="space-y-2">
          <label
            htmlFor="title"
            className="text-sm font-medium"
          >
            Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            value={title}
            onChange={(event) =>
              handleTitleChange(event.target.value)
            }
            placeholder="Enter blog title"
            maxLength={150}
            required
            aria-invalid={Boolean(state.errors?.title)}
            className={inputClass}
          />

          <FieldError errors={state.errors?.title} />
        </div>

        {/* Slug */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="slug"
              className="text-sm font-medium"
            >
              Slug
            </label>

            <button
              type="button"
              onClick={() => {
                setSlug(generateSlug(title));
                setSlugEdited(false);
              }}
              className="font-mono text-xs text-muted
                hover:text-foreground"
            >
              Regenerate
            </button>
          </div>

          <input
            id="slug"
            name="slug"
            type="text"
            value={slug}
            onChange={(event) => {
              setSlugEdited(true);
              setSlug(event.target.value);
            }}
            placeholder="your-blog-title"
            maxLength={150}
            required
            aria-invalid={Boolean(state.errors?.slug)}
            className={`${inputClass} font-mono`}
          />

          <p className="break-all font-mono text-xs text-muted">
            /blogs/{slug || "your-blog-title"}
          </p>

          <FieldError errors={state.errors?.slug} />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="description"
              className="text-sm font-medium"
            >
              Description
            </label>

            <span className="font-mono text-xs text-muted">
              {description.length}/300
            </span>
          </div>

          <textarea
            id="description"
            name="description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="A short introduction to your article..."
            rows={3}
            maxLength={300}
            required
            aria-invalid={Boolean(state.errors?.description)}
            className={`${inputClass} resize-y`}
          />

          <FieldError errors={state.errors?.description} />
        </div>

        {/* Markdown editor */}
        <MarkdownEditor
          value={content}
          onChange={setContent}
          error={state.errors?.content?.[0]}
        />

        <FieldError errors={state.errors?.intent} />

        {/* Form actions */}
        <div
          className="flex flex-wrap items-center justify-between
            gap-3 border-t border-border pt-5"
        >
          <Link
            href="/admin/blogs"
            className="text-sm text-muted hover:text-foreground"
          >
            Cancel
          </Link>

          <div className="flex items-center gap-2">
            {isPending && (
              <LoaderCircle
                size={16}
                className="animate-spin text-muted"
                aria-label="Saving blog"
              />
            )}

            <button
              type="submit"
              name="intent"
              value="draft"
              disabled={isPending}
              onClick={(event) => {
                if (
                  isPublished &&
                  !window.confirm(
                    "Unpublish this blog? It will no longer be publicly accessible."
                  )
                ) {
                  event.preventDefault();
                }
              }}
              className={`rounded-md border px-4 py-2 text-sm
                transition-colors disabled:cursor-not-allowed ${
                  isPublished
                    ? "border-red-200 text-red-600 hover:bg-red-50"
                    : "border-border hover:bg-neutral-100"
                }`}
            >
              {isPublished ? "Unpublish" : "Save draft"}
            </button>

            <button
              type="submit"
              name="intent"
              value="publish"
              disabled={isPending}
              className="rounded-md bg-foreground px-4 py-2
                text-sm text-background transition-opacity
                hover:opacity-90 disabled:cursor-not-allowed"
            >
              {isPublished && isEditing ? "Save changes" : "Publish"}
            </button>
          </div>
        </div>
      </fieldset>
    </form>
  );
}