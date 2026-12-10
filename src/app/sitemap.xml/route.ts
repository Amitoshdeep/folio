import { connection } from "next/server";
import { getBlogsForSitemap } from "@/queries/blogs";

const BASE_URL = "https://amitosh.site";

export async function GET() {
  await connection();

  const blogs = await getBlogsForSitemap();

  const urls = [
    `<url><loc>${BASE_URL}</loc></url>`,
    `<url><loc>${BASE_URL}/projects</loc></url>`,
    `<url><loc>${BASE_URL}/blogs</loc></url>`,
    `<url><loc>${BASE_URL}/gallery</loc></url>`,

    ...blogs.map(
      (blog) => `
        <url>
          <loc>${BASE_URL}/blogs/${encodeURIComponent(blog.slug)}</loc>
          <lastmod>${new Date(blog.updatedAt).toISOString()}</lastmod>
        </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}