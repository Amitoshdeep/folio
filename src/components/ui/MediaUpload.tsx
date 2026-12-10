"use client";

import { useRef, useState } from "react";

import {
  Upload,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import { uploadMedia, mediaRules } from "@/lib/upload";
import type {
  MediaKind,
  MediaUploadResult,
} from "@/types/media";

type MediaUploadProps = {
  kind: MediaKind;
  onUpload?: (url: string) => void;
  onUploadComplete?: (
    result: MediaUploadResult
  ) => void;
  onUploadingChange?: (
    uploading: boolean
  ) => void;
  disabled?: boolean;
  compact?: boolean;
  label?: string;
};

export default function MediaUpload({
  kind,
  onUpload,
  onUploadComplete,
  onUploadingChange,
  disabled = false,
  compact = false,
  label = "Upload file",
}: MediaUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleUpload(file?: File) {
    if (!file || uploading || disabled) return;

    setUploading(true);
    onUploadingChange?.(true);
    setProgress(0);
    setError("");
    setSuccess(false);

    try {
      const result = await uploadMedia(
        file,
        kind,
        setProgress
      );

      onUpload?.(result.url);
      onUploadComplete?.(result);

      setSuccess(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Upload failed."
      );
    } finally {
      setUploading(false);
      onUploadingChange?.(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={mediaRules[kind].accept}
        className="hidden"
        disabled={disabled || uploading}
        onChange={(event) =>
          handleUpload(event.target.files?.[0])
        }
      />

      <button
        type="button"
        disabled={disabled || uploading}
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-2
          rounded-md border border-border
          px-3 py-2 text-xs
          hover:bg-neutral-100
          disabled:cursor-not-allowed
          disabled:opacity-50"
      >
        {uploading ? (
          <LoaderCircle
            size={14}
            className="animate-spin"
          />
        ) : (
          <Upload size={14} />
        )}

        {uploading
          ? `Uploading ${progress}%`
          : label}
      </button>

      {!compact && (
        <p className="text-xs text-muted">
          {mediaRules[kind].description}
        </p>
      )}

      {uploading && (
        <div
          role="progressbar"
          aria-label="Upload progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-1.5 overflow-hidden
            rounded-full bg-neutral-200"
        >
          <div
            className="h-full rounded-full
              bg-foreground transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {success && (
        <p
          role="status"
          className="flex items-center gap-1.5
            text-xs text-green-600"
        >
          <CheckCircle2 size={13} />
          Uploaded successfully.
        </p>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}