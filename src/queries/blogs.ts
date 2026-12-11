import { connectDB } from "@/lib/mongodb"
import Blog from "@/models/Blog";
import { cacheTag } from "next/cache";
import { cacheLife } from "next/cache";



export async function getLatestBlogs() {
  "use cache";

  cacheLife("hours");
  cacheTag("blogs");

  await connectDB();

  const blogs = await Blog.find({ published: true })
    .select("-content")
    .sort({ publishedAt: -1, _id: -1 })
    .limit(4)
    .lean();

  return blogs.map((blog) => ({
    ...blog,
    _id: blog._id.toString()
  }));
}

export async function getAllBlogs(page: number = 1) {
  "use cache";

  cacheLife("hours");
  cacheTag("blogs");

  if (!Number.isSafeInteger(page) || page < 1 || page > 10000) {
    page = 1;
  }

  await connectDB();

  const limit = 6;
  const skip = (page - 1) * limit;

  const [blogs, total] = await Promise.all([
    Blog.find({ published: true })
      .select("-content")
      .sort({ publishedAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Blog.countDocuments({ published: true })
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    blogs: blogs.map((blog) => ({
      ...blog,
      _id: blog._id.toString()
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages
    }
  };
}

export async function getBlogBySlug(slug: string){
  "use cache";

  cacheLife("hours");
  cacheTag("blogs");

  await connectDB();

  const blog = await Blog.findOne({ slug, published: true }).lean();

  if(!blog){
    return null;
  }

  cacheTag(`blog:${blog.slug}`);

  return {
    ...blog,
    _id: blog._id.toString(),
  }
}

export async function getBlogsForSitemap() {
  "use cache";

  cacheLife("hours");
  cacheTag("blogs");

  await connectDB();

  const blogs = await Blog.find({ published: true })
    .select("slug updatedAt -_id")
    .lean();

  return blogs.map((blog) => ({
    slug: blog.slug,
    updatedAt: blog.updatedAt,
  }));
}

export async function getBlogsForRSS() {
  "use cache";

  cacheLife("hours");
  cacheTag("blogs");

  await connectDB();

  const blogs = await Blog.find({ published: true })
    .select("_id title slug description publishedAt createdAt")
    .sort({ publishedAt: -1, _id: -1 })
    .limit(20)
    .lean();

  return blogs.map((blog) => ({
    id: blog._id.toString(),
    title: blog.title,
    slug: blog.slug,
    description: blog.description,
    publishedAt: blog.publishedAt ?? blog.createdAt,
  }));
}
