export function isGifImage(src: string | null | undefined): boolean {
  return /\.gif$/i.test((src ?? "").split(/[?#]/, 1)[0]);
}

export function getOptimizedImageUrl(
  imageUrl: string,
  width = 800
): string {
  try {
    const url = new URL(imageUrl);

    if (
      url.hostname !== "res.cloudinary.com" ||
      !url.pathname.includes("/image/upload/")
    ) {
      return imageUrl;
    }

    const safeWidth = Number.isFinite(width)
      ? Math.min(2400, Math.max(100, Math.round(width)))
      : 800;

    url.pathname = url.pathname.replace(
      "/image/upload/",
      `/image/upload/c_limit,w_${safeWidth}/f_auto/q_auto/`
    );

    return url.toString();
  } catch {
    return imageUrl;
  }
}
