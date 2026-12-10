"use server";

import mongoose from "mongoose";
import { z } from "zod";

import {
  updateTag,
  revalidatePath,
} from "next/cache";

import { redirect } from "next/navigation";

import Gallery from "@/models/Gallery";

import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/authorization";

import {
  getVerifiedGalleryMedia,
} from "@/lib/gallery-media";

import { gallerySchema } from "@/validations/gallery";

import type {
  GalleryActionState,
} from "@/types/gallery";

// ----------------------------------------
// Form parsing
// ----------------------------------------

function parseGalleryForm(formData: FormData) {
  return gallerySchema.safeParse({
    imageUrl: formData.get("imageUrl"),
    publicId: formData.get("publicId"),
    width: Number(formData.get("width")),
    height: Number(formData.get("height")),
    caption: formData.get("caption") ?? "",
    published: formData.get("published") === "on",
  });
}

// ----------------------------------------
// Cache invalidation
// ----------------------------------------

function invalidateGalleryCache() {
  updateTag("gallery");

  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidatePath("/admin");
}

// ----------------------------------------
// Create image
// ----------------------------------------

export async function createGalleryImage(
  _prevState: GalleryActionState,
  formData: FormData
): Promise<GalleryActionState> {
  await requireAdmin();

  const result = parseGalleryForm(formData);

  if (!result.success) {
    return {
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  try {
    await connectDB();

    const media = await getVerifiedGalleryMedia(
      result.data.publicId
    );

    await Gallery.create({
      ...result.data,
      ...media,
    });
  } catch (error) {
    console.error(
      "Create gallery image failed:",
      error
    );

    return {
      message: "Unable to create the gallery image.",
    };
  }

  invalidateGalleryCache();

  redirect("/admin/gallery");
}

// ----------------------------------------
// Update image
// ----------------------------------------

export async function updateGalleryImage(
  id: string,
  _prevState: GalleryActionState,
  formData: FormData
): Promise<GalleryActionState> {
  await requireAdmin();

  if (!mongoose.isObjectIdOrHexString(id)) {
    return {
      message: "Invalid gallery image ID.",
    };
  }

  const result = parseGalleryForm(formData);

  if (!result.success) {
    return {
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  try {
    await connectDB();

    const media = await getVerifiedGalleryMedia(
      result.data.publicId
    );

    const image = await Gallery.findByIdAndUpdate(
      id,
      {
        $set: {
          ...result.data,
          ...media,
        },
      },
      {
        runValidators: true,
        returnDocument: "after",
      }
    );

    if (!image) {
      return {
        message: "Gallery image not found.",
      };
    }
  } catch (error) {
    console.error(
      "Update gallery image failed:",
      error
    );

    return {
      message: "Unable to update the gallery image.",
    };
  }

  invalidateGalleryCache();

  redirect("/admin/gallery");
}

// ----------------------------------------
// Delete image
// ----------------------------------------

export async function deleteGalleryImage(
  id: string
): Promise<GalleryActionState> {
  await requireAdmin();

  if (!mongoose.isObjectIdOrHexString(id)) {
    return {
      message: "Invalid gallery image ID.",
    };
  }

  try {
    await connectDB();

    const image =
      await Gallery.findByIdAndDelete(id);

    if (!image) {
      return {
        message: "Gallery image not found.",
      };
    }
  } catch (error) {
    console.error(
      "Delete gallery image failed:",
      error
    );

    return {
      message: "Unable to delete the gallery image.",
    };
  }

  invalidateGalleryCache();

  return {};
}

// ----------------------------------------
// Publish / unpublish image
// ----------------------------------------

export async function setGalleryImagePublished(
  id: string,
  published: boolean
): Promise<GalleryActionState> {
  await requireAdmin();

  if (
    !mongoose.isObjectIdOrHexString(id) ||
    typeof published !== "boolean"
  ) {
    return {
      message: "Invalid gallery request.",
    };
  }

  try {
    await connectDB();

    const image = await Gallery.findByIdAndUpdate(
      id,
      {
        $set: { published },
      },
      {
        runValidators: true,
        returnDocument: "after",
      }
    );

    if (!image) {
      return {
        message: "Gallery image not found.",
      };
    }
  } catch (error) {
    console.error(
      "Update gallery status failed:",
      error
    );

    return {
      message: "Unable to update gallery status.",
    };
  }

  invalidateGalleryCache();

  return {};
}