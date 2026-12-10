import { connection } from "next/server";
import { getBlogsForRSS } from "@/queries/blogs";

const BASE_URL = "https://www.amitosh.site";
const FEED_URL = `${BASE_URL}/feed.xml`;

function escapeXML(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  await connection();

  const blogs = await getBlogsForRSS();

  const items = blogs.map((blog) => {
    const url = `${BASE_URL}/blogs/${encodeURIComponent(blog.slug)}`;

    return `
      <item>
        <title>${escapeXML(blog.title)}</title>
        <link>${escapeXML(url)}</link>
        <description>${escapeXML(blog.description)}</description>
        <guid isPermaLink="false">${BASE_URL}/blog-id/${blog.id}</guid>
        <pubDate>${new Date(blog.publishedAt).toUTCString()}</pubDate>
      </item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Amitoshdeep Singh</title>
    <link>${BASE_URL}</link>
    <description>Thoughts on software, infrastructure and everything in between.</description>
    <language>en</language>
    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml" />
    ${items.join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}