import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import Gallery from "@/models/Gallery";

const visitorIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export async function updateLike(
  request: Request,
  params: Promise<{ id: string }>,
  collection: "blogs" | "gallery"
) {
  const isBlog = collection === "blogs";
  const subject = isBlog ? "Blog" : "Photograph";

  try {
    const { id } = await params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return NextResponse.json({ success: false, message: `Invalid ${subject.toLowerCase()} ID.` }, { status: 400 });
    }

    if (request.headers.get("sec-fetch-site") === "cross-site") {
      return NextResponse.json({ success: false, message: "Cross-site requests are not allowed." }, { status: 403 });
    }

    const contentType = request.headers.get("content-type");
    if (contentType?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return NextResponse.json({ success: false, message: "Unsupported content type." }, { status: 415 });
    }

    const body = await request.json().catch(() => null);
    const { liked, visitorId } = body ?? {};
    if (typeof liked !== "boolean" || typeof visitorId !== "string" || !visitorIdPattern.test(visitorId)) {
      return NextResponse.json({ success: false, message: "Invalid like operation." }, { status: 400 });
    }

    await connectDB();

    const publishedItem = { _id: id, published: true };

    // Check membership and change the count in the same atomic update.
    const filter = { ...publishedItem, likedBy: liked ? { $ne: visitorId } : visitorId };
    const update = liked
      ? { $addToSet: { likedBy: visitorId }, $inc: { likes: 1 } }
      : { $pull: { likedBy: visitorId }, $inc: { likes: -1 } };
    const options = { returnDocument: "after", timestamps: false } as const;
    const updated = await (isBlog
      ? Blog.findOneAndUpdate(filter, update, options).select("likes slug").lean()
      : Gallery.findOneAndUpdate(filter, update, options).select("likes").lean());

    if (updated) {
      revalidateTag("slug" in updated ? `blog:${updated.slug}` : "gallery", { expire: 0 });
      return NextResponse.json({ success: true, likes: updated.likes });
    }

    const existing = await (isBlog
      ? Blog.findOne(publishedItem).select("likes").lean()
      : Gallery.findOne(publishedItem).select("likes").lean());

    if (!existing) {
      return NextResponse.json({ success: false, message: `${subject} not found.` }, { status: 404 });
    }

    return NextResponse.json({ success: true, likes: existing.likes ?? 0 });
  } catch (error) {
    console.error(`${subject} like failed:`, error);
    return NextResponse.json({ success: false, message: "Unable to update like." }, { status: 500 });
  }
}
