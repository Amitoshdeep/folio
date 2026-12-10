import { NextResponse } from "next/server";

import { getGalleryImages } from "@/queries/gallery";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const requestedPage = Number(
    searchParams.get("page") ?? "1"
  );

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
      ? requestedPage
      : 1;

  try {
    const result = await getGalleryImages(page);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Fetch gallery failed:", error);

    return NextResponse.json(
      {
        message: "Unable to load photographs.",
      },
      { status: 500 }
    );
  }
}