import { requireAdmin } from "@/lib/authorization";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

type BlogFilters = {
  search?: string;
  status?: "all" | "published" | "draft";
};

export async function getAdminBlogs({
  search,
  status = "all",
}: BlogFilters = {}) {
  await requireAdmin();
  await connectDB();

  const filters: {
    title?: { $regex: string; $options: string };
    published?: boolean;
  } = {};

  const searchTerm = search?.trim();

  if (searchTerm) {
    const escapedSearch = searchTerm.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filters.title = {
      $regex: escapedSearch,
      $options: "i",
    };
  }

  if (status === "published") {
    filters.published = true;
  } else if (status === "draft") {
    filters.published = false;
  }

  const blogs = await Blog.find(filters)
    .sort({ updatedAt: -1 })
    .select("_id title slug published readingTime updatedAt publishedAt")
    .lean();

  return { blogs };
}