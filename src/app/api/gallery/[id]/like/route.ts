import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";

import Gallery from "@/models/Gallery";
import { connectDB } from "@/lib/mongodb";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid photograph ID.",
        },
        { status: 400 }
      );
    }

    const body = await request.json().catch(() => null);

    if (typeof body?.liked !== "boolean") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid like operation.",
        },
        { status: 400 }
      );
    }

    const liked: boolean = body.liked;

    const fetchSite = request.headers.get("sec-fetch-site");

    if (fetchSite === "cross-site") {
      return NextResponse.json(
        {
          success: false,
          message: "Cross-site requests are not allowed.",
        },
        { status: 403 }
      );
    }

    const contentType = request.headers.get("content-type");

    if (
      contentType?.split(";")[0].trim().toLowerCase() !==
      "application/json"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Unsupported content type.",
        },
        { status: 415 }
      );
    }

    await connectDB();

    const image = await Gallery.findOneAndUpdate(
      {
        _id: id,
        published: true,
        ...(!liked && {
          likes: { $gt: 0 },
        }),
      },
      {
        $inc: {
          likes: liked ? 1 : -1,
        },
      },
      {
        returnDocument: "after",
        timestamps: false,
      }
    )
      .select("likes")
      .lean();

    if (!image) {
      const existing = await Gallery.findOne({
        _id: id,
        published: true,
      })
        .select("likes")
        .lean();

      if (!existing) {
        return NextResponse.json(
          {
            success: false,
            message: "Photograph not found.",
          },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        likes: existing.likes ?? 0,
      });
    }

    revalidateTag("gallery", "max");

    return NextResponse.json({
      success: true,
      likes: image.likes,
    });
  } catch (error) {
    console.error("Gallery like failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update like.",
      },
      { status: 500 }
    );
  }
}