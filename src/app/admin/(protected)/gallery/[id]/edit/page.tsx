import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { updateGalleryImage } from "@/actions/gallery";
import { getAdminGalleryImageById } from "@/queries/admin-gallery";

import GalleryForm from "../../_components/GalleryForm";

type EditPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function EditGalleryContent({
  params,
}: EditPageProps) {
  const { id } = await params;

  const image = await getAdminGalleryImageById(id);

  if (!image) {
    notFound();
  }

  const action = updateGalleryImage.bind(null, id);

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
          Edit photograph
        </h1>

        <p className="mt-1 text-sm text-muted">
          Update your photograph or its caption.
        </p>
      </header>

      <GalleryForm
        action={action}
        initialValues={image}
        submitLabel="Save changes"
      />
    </div>
  );
}

export default function EditGalleryImagePage(
  props: EditPageProps
) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4 animate-pulse">
          <div className="h-8 w-48 rounded bg-neutral-200" />
          <div className="h-72 max-w-2xl rounded-lg bg-neutral-100" />
          <div className="h-24 max-w-2xl rounded bg-neutral-100" />
        </div>
      }
    >
      <EditGalleryContent {...props} />
    </Suspense>
  );
}