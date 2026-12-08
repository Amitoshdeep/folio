"use server";

import { z } from "zod";
import { updateTag, revalidatePath } from "next/cache";

import Profile from "@/models/Profile";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/authorization";
import { profileSchema } from "@/validations/profile";

import type { ProfileActionState } from "@/types/profile";

export async function updateProfile(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  await requireAdmin();

  const rawSocials = formData.get("socials");

  let socials: unknown;

  if (
    typeof rawSocials !== "string" ||
    rawSocials.length > 30_000
  ) {
    return {
      message: "Invalid social links.",
    };
  }

  try {
    socials = JSON.parse(rawSocials);
  } catch {
    return {
      message: "Invalid social links.",
    };
  }

  const result = profileSchema.safeParse({
    name: formData.get("name"),
    title: formData.get("title"),
    bio: formData.get("bio"),
    avatar: formData.get("avatar"),
    resume: formData.get("resume"),
    socials,
  });

  if (!result.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  try {
    await connectDB();

    await Profile.findByIdAndUpdate(
      "profile",
      {
        $set: result.data,
      },
      {
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
        returnDocument: "after",
      }
    );
  } catch (error) {
    console.error("Profile update failed:", error);

    return {
      success: false,
      message: "Unable to update your profile.",
    };
  }

  updateTag("profile");

  revalidatePath("/admin/profile");

  return {
    success: true,
    message: "Profile updated successfully.",
  };
}