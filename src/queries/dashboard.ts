import { requireAdmin } from "@/lib/authorization";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function getDashboardStats() {
  await requireAdmin();
  await connectDB();

  const [totalBlogs, publishedBlogs, draftBlogs] = await Promise.all([
    Blog.countDocuments(),
    Blog.countDocuments({ published: true }),
    Blog.countDocuments({ published: false }),
  ]);

  return {
    totalBlogs,
    publishedBlogs,
    draftBlogs,
  };
}

export async function getRecentBlogs() {
  await requireAdmin();
  await connectDB();
 
  const recentBlogs = await Blog.find()  
  .sort({ updatedAt: -1 })
  .limit(5)
  .select("title slug published updatedAt")
  .lean();

  return {
    recentBlogs
  }

}