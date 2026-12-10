import { connectDB } from "@/lib/mongodb";
import Gallery from "@/models/Gallery";
import { cacheLife, cacheTag } from "next/cache";

import type {
  GalleryImage,
  GalleryPagination,
} from "@/types/gallery";

export async function getLatestGalleryImages(): Promise<
  GalleryImage[]
> {
  "use cache";

  cacheLife("hours");
  cacheTag("gallery");

  await connectDB();

  const images = await Gallery.find({
    published: true,
  })
    .sort({ createdAt: -1, _id: -1 })
    .limit(8)
    .lean();

  return images.map((image) => ({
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
  }));
}

export async function getGalleryImages(
  page = 1
): Promise<{
  images: GalleryImage[];
  pagination: GalleryPagination;
}> {
  "use cache";

  cacheLife("minutes");
  cacheTag("gallery");

  await connectDB();

  const limit = 12;

  const requestedPage =
    Number.isSafeInteger(page) && page > 0
      ? page
      : 1;

  const filter = {
    published: true,
  };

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