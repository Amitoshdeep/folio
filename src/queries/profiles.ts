import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import { cacheLife, cacheTag } from "next/cache";

export async function getProfile() {
  "use cache";

  cacheLife("hours");
  cacheTag("profile");

  await connectDB();

  return Profile.findById("profile").lean();
}