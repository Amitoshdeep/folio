import { connectDB } from "@/lib/mongodb"
import Blog from "@/models/Blog";



export async function getLatestBlogs(){
  await connectDB();
  return await Blog.find({published: true }).sort({ publishedAt: -1 }).limit(4);
}

export async function getAllBlogs(){
  await connectDB();

  return await Blog.find({published: true }).sort({ publishedAt: -1 });
}

export async function getBlogBySlug(slug: string){
  await connectDB();

  return await Blog.findOne({ slug, published: true })
}