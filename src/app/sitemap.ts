import type { MetadataRoute } from "next";
import { getBlogsForSitemap } from "@/queries/blogs";

const BASE_URL = "https://amitosh.site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogsForSitemap();

  return [
    { url: BASE_URL },
    { url: `${BASE_URL}/projects` },
    { url: `${BASE_URL}/blogs` },

    ...blogs.map((blog) => ({
      url: `${BASE_URL}/blogs/${encodeURIComponent(blog.slug)}`,
      lastModified: blog.updatedAt,
    })),
  ];
}