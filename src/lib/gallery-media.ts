import { getCloudinary } from "@/lib/cloudinary";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

const ALLOWED_FORMATS = [
  "jpg",
  "jpeg",
  "png",
  "webp",
];

export async function getVerifiedGalleryMedia(
  publicId: string
) {
  if (
    !/^folio\/gallery\/[a-f0-9-]{36}$/i.test(
      publicId
    )
  ) {
    throw new Error("Invalid gallery asset.");
  }

  const { cloudinary } = getCloudinary();

  const asset = await cloudinary.api.resource(
    publicId,
    {
      resource_type: "image",
      type: "upload",
    }
  );

  if (
    asset.public_id !== publicId ||
    asset.resource_type !== "image" ||
    asset.type !== "upload" ||
    !ALLOWED_FORMATS.includes(asset.format) ||
    typeof asset.bytes !== "number" ||
    asset.bytes <= 0 ||
    asset.bytes > MAX_IMAGE_SIZE ||
    !Number.isInteger(asset.width) ||
    !Number.isInteger(asset.height) ||
    asset.width <= 0 ||
    asset.height <= 0 ||
    typeof asset.secure_url !== "string"
  ) {
    throw new Error("Invalid gallery image.");
  }

  return {
    imageUrl: asset.secure_url as string,
    publicId: asset.public_id as string,
    width: asset.width as number,
    height: asset.height as number,
  };
}