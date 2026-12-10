"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImagePlus, LoaderCircle } from "lucide-react";

import MediaUpload from "@/components/ui/MediaUpload";

import type {
  GalleryActionState,
  GalleryFields,
} from "@/types/gallery";

import type { MediaUploadResult } from "@/types/media";

type GalleryFormProps = {
  action: (
    state: GalleryActionState,
    formData: FormData
  ) => Promise<GalleryActionState>;
  initialValues?: GalleryFields;
  submitLabel?: string;
};

const defaultValues: GalleryFields = {
  imageUrl: "",
  publicId: "",
  width: 0,
  height: 0,
  caption: "",
  published: true,
};

export default function GalleryForm({
  action,
  initialValues = defaultValues,
  submitLabel = "Add image",
}: GalleryFormProps) {
  const [state, formAction, pending] =
    useActionState(action, {});

  const [values, setValues] =
    useState<GalleryFields>(initialValues);

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  function handleUpload(result: MediaUploadResult) {
    if (!result.width || !result.height) {
      setUploadError("Unable to determine image dimensions.");
      return;
    }

    setUploadError("");

    setValues((previous) => ({
      ...previous,
      imageUrl: result.url,
      publicId: result.publicId,
      width: result.width!,
      height: result.height!,
    }));
  }

  const disabled = pending || uploading;

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      <input
        type="hidden"
        name="imageUrl"
        value={values.imageUrl}
      />

      <input
        type="hidden"
        name="publicId"
        value={values.publicId}
      />

      <input
        type="hidden"
        name="width"
        value={values.width}
      />

      <input
        type="hidden"
        name="height"
        value={values.height}
      />

      {/* Image preview */}
      <div className="space-y-3">
        <p className="text-sm font-medium">
          Photograph
        </p>

        <div className="flex min-h-56 items-center
          justify-center overflow-hidden rounded-lg
          border border-border bg-neutral-50 p-3"
        >
          {values.imageUrl ? (
            <Image
              src={values.imageUrl}
              alt={values.caption || "Gallery preview"}
              width={values.width}
              height={values.height}
              unoptimized
              className="max-h-96 w-auto rounded-md object-contain"
            />
          ) : (
            <div className="flex flex-col items-center
              gap-2 py-12 text-muted"
            >
              <ImagePlus size={28} strokeWidth={1.5} />

              <p className="text-sm">
                No photograph selected
              </p>
            </div>
          )}
        </div>

        <MediaUpload
          kind="gallery"
          label={
            values.imageUrl
              ? "Replace image"
              : "Upload image"
          }
          disabled={pending}
          onUploadingChange={setUploading}
          onUploadComplete={handleUpload}
        />

        {values.width > 0 && (
          <p className="text-xs text-muted">
            {values.width} × {values.height} px
          </p>
        )}

        {uploadError && (
          <p role="alert" className="text-xs text-red-600">
            {uploadError}
          </p>
        )}

        {(["imageUrl", "publicId", "width", "height"] as const)
          .map((field) =>
            state.errors?.[field]?.map((error) => (
              <p
                key={`${field}-${error}`}
                className="text-xs text-red-600"
              >
                {error}
              </p>
            ))
          )}
      </div>

      {/* Caption */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label
            htmlFor="caption"
            className="text-sm font-medium"
          >
            Caption
          </label>

          <span className="text-xs text-muted">
            {values.caption.length}/300
          </span>
        </div>

        <textarea
          id="caption"
          name="caption"
          rows={3}
          maxLength={300}
          value={values.caption}
          disabled={disabled}
          placeholder="A little memory..."
          onChange={(event) =>
            setValues((previous) => ({
              ...previous,
              caption: event.target.value,
            }))
          }
          className="w-full resize-none rounded-md
            border border-border bg-transparent
            px-3 py-2 text-sm outline-none
            focus:border-foreground"
        />

        <p className="text-xs text-muted">
          Optional. Let the photograph speak for itself.
        </p>

        {state.errors?.caption?.map((error) => (
          <p key={error} className="text-xs text-red-600">
            {error}
          </p>
        ))}
      </div>

      {/* Publish */}
      <label className="flex cursor-pointer items-start
        gap-3 rounded-md border border-border p-4"
      >
        <input
          type="checkbox"
          name="published"
          checked={values.published}
          disabled={disabled}
          onChange={(event) =>
            setValues((previous) => ({
              ...previous,
              published: event.target.checked,
            }))
          }
          className="mt-1 accent-foreground"
        />

        <div>
          <p className="text-sm font-medium">
            Publish photograph
          </p>

          <p className="mt-1 text-xs text-muted">
            Make this image visible in your public gallery.
          </p>
        </div>
      </label>

      {state.message && (
        <p
          role="alert"
          className="rounded-md bg-red-50 p-3 text-sm text-red-600"
        >
          {state.message}
        </p>
      )}

      {/* Form actions */}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={disabled || !values.imageUrl}
          className="inline-flex items-center gap-2
            rounded-md bg-foreground px-4 py-2
            text-sm text-background
            disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending && (
            <LoaderCircle
              size={14}
              className="animate-spin"
            />
          )}

          {pending ? "Saving..." : submitLabel}
        </button>

        <Link
          href="/admin/gallery"
          className="rounded-md border border-border
            px-4 py-2 text-sm hover:bg-neutral-100"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}