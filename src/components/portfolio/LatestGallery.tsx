import { getLatestGalleryImages } from "@/queries/gallery";

import GalleryCarousel from "./GalleryCarousel";

export default async function LatestGallery() {
  const images = await getLatestGalleryImages();

  if (images.length === 0) {
    return null;
  }

  return <GalleryCarousel images={images} />;
}