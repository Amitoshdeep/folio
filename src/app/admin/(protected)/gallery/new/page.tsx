import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { createGalleryImage } from "@/actions/gallery";
import GalleryForm from "../_components/GalleryForm";

export default function NewGalleryImagePage() {
  return (
    <div className="space-y-6">
      <Link
        href="/admin/gallery"
        className="inline-flex items-center gap-2
          text-sm text-muted hover:text-foreground"
      >
        <ArrowLeft size={14} />
        Back to gallery
      </Link>

      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          Add photograph
        </h1>

        <p className="mt-1 text-sm text-muted">
          Add another little moment to your gallery.
        </p>
      </header>

      <GalleryForm
        action={createGalleryImage}
        submitLabel="Add photograph"
      />
    </div>
  );
}