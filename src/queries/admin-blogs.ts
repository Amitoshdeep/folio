import { requireAdmin } from "@/lib/authorization";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { isObjectIdOrHexString } from "mongoose";

type BlogFilters = {
  search?: string;
  status?: "all" | "published" | "draft";
  page?: number;
};

export async function getAdminBlogs({
  search,
  status = "all",
  page = 1,
}: BlogFilters = {}) {
  await requireAdmin();
  await connectDB();

  // Pagination
  const limit = 10;

  const currentPage =
    Number.isSafeInteger(page) && page > 0
      ? Math.min(page, Math.floor(Number.MAX_SAFE_INTEGER / limit))
      : 1;

  const skip = (currentPage - 1) * limit;

  // Dynamic filters
  const filters: {
    title?: { $regex: string; $options: string };
    published?: boolean;
  } = {};

  const searchTerm = search?.trim().slice(0, 100);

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

  // Concurrent database queries
  const [blogs, totalBlogs] = await Promise.all([
    Blog.find(filters)
      .sort({ updatedAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .select("_id title slug published readingTime updatedAt publishedAt")
      .lean(),

    Blog.countDocuments(filters),
  ]);

  const totalPages = Math.ceil(totalBlogs / limit);

  return {
    blogs,
    pagination: {
      currentPage,
      totalPages,
      totalBlogs,
      limit,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

export async function getAdminBlogById(id: string) {
  await requireAdmin();

  if (!isObjectIdOrHexString(id)) {
    return null;
  }

  await connectDB();

  const blog = await Blog.findById(id).lean();

  if (!blog) {
    return null;
  }

  return {
    ...blog,
    _id: blog._id.toString(),
  };
}