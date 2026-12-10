import mongoose from "mongoose";

import Gallery from "@/models/Gallery";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/authorization";

import type {
  GalleryFilters,
  GalleryFields,
  GalleryImage,
  GalleryPagination,
} from "@/types/gallery";

export async function getAdminGalleryImages({
  status = "all",
  page = 1,
}: GalleryFilters = {}): Promise<{
  images: GalleryImage[];
  pagination: GalleryPagination;
}> {
  await requireAdmin();
  await connectDB();

  const limit = 12;

  const requestedPage =
    Number.isSafeInteger(page) && page > 0
      ? page
      : 1;

  const filter =
    status === "published"
      ? { published: true }
      : status === "draft"
        ? { published: false }
        : {};

  const totalImages =
    await Gallery.countDocuments(filter);

  const totalPages = Math.ceil(
    totalImages / limit
  );

  const currentPage = Math.min(
    requestedPage,
    Math.max(1, totalPages)
  );

  const images = await Gallery.find(filter)
    .sort({ createdAt: -1, _id: -1 })
    .skip((currentPage - 1) * limit)
    .limit(limit)
    .lean();

  return {
    images: images.map((image) => ({
      id: image._id.toString(),
      imageUrl: image.imageUrl,
      publicId: image.publicId,
      width: image.width,
      height: image.height,
      caption: image.caption ?? "",
      likes: image.likes ?? 0,
      published: image.published ?? false,
      createdAt: image.createdAt.toISOString(),
      updatedAt: image.updatedAt.toISOString(),
    })),

    pagination: {
      currentPage,
      totalPages,
      totalImages,
      limit,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

export async function getAdminGalleryImageById(
  id: string
): Promise<GalleryFields | null> {
  await requireAdmin();

  if (!mongoose.isObjectIdOrHexString(id)) {
    return null;
  }

  await connectDB();

  const image = await Gallery.findById(id).lean();

  if (!image) return null;

  return {
    imageUrl: image.imageUrl,
    publicId: image.publicId,
    width: image.width,
    height: image.height,
    caption: image.caption ?? "",
    published: image.published ?? false,
  };
}

export async function getAdminGalleryStats() {
  await requireAdmin();
  await connectDB();

  const [totalImages, publishedImages] =
    await Promise.all([
      Gallery.countDocuments(),
      Gallery.countDocuments({ published: true }),
    ]);

  return {
    totalImages,
    publishedImages,
    draftImages: totalImages - publishedImages,
  };
}