import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getAdminSession } from "@/lib/authorization";
import { getCloudinary } from "@/lib/cloudinary";

// export const runtime = "nodejs";

const requestSchema = z.object({
  kind: z.enum([
    "avatar",
    "resume",
    "blog",
    "gallery",
  ]),
});

const allowedFormats = {
  avatar: "jpg,jpeg,png,webp,gif",
  resume: "pdf",
  blog: "jpg,jpeg,png,webp,gif",
  gallery: "jpg,jpeg,png,webp",
};

export async function POST(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json(
      { message: "Unauthorized." },
      { status: 401 }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request." },
      { status: 400 }
    );
  }

  const result = requestSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { message: "Invalid media type." },
      { status: 400 }
    );
  }

  try {
    const {
      cloudinary,
      cloudName,
      apiKey,
      apiSecret,
    } = getCloudinary();

    const { kind } = result.data;

    const params = {
      timestamp: Math.floor(Date.now() / 1000),
      public_id: `folio/${kind}/${randomUUID()}`,
      allowed_formats: allowedFormats[kind],
      overwrite: "false",
    };

    const signature =
      cloudinary.utils.api_sign_request(
        params,
        apiSecret
      );

    return NextResponse.json(
      {
        cloudName,
        apiKey,
        signature,
        params,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Upload signature failed:", error);

    return NextResponse.json(
      { message: "Unable to initialize upload." },
      { status: 500 }
    );
  }
}
