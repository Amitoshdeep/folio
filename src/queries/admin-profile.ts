import Profile from "@/models/Profile";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/authorization";

import type { ProfileFields } from "@/types/profile";

export async function getAdminProfile(): Promise<ProfileFields> {
  await requireAdmin();
  await connectDB();

  const profile = await Profile.findById("profile").lean();

  return {
    name: profile?.name ?? "",
    title: profile?.title ?? "",
    bio: profile?.bio ?? "",
    avatar: profile?.avatar ?? "",
    resume: profile?.resume ?? "",

    socials:
      profile?.socials?.map((social) => ({
        platform: social.platform,
        url: social.url,
      })) ?? [],
  };
}