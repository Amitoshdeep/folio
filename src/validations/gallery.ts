import { z } from "zod";

export const gallerySchema = z.object({
  imageUrl: z
    .string()
    .trim()
    .min(1, "An image is required.")
    .max(2048, "Image URL is too long.")
    .refine(
      (value) => {
        try {
          const url = new URL(value);

          return (
            url.protocol === "https:" &&
            url.hostname === "res.cloudinary.com" &&
            !url.username &&
            !url.password
          );
        } catch {
          return false;
        }
      },
      {
        message: "Enter a valid Cloudinary image URL.",
      }
    ),

  publicId: z
    .string()
    .trim()
    .min(1, "Image public ID is required.")
    .max(255),

  width: z
    .number()
    .int()
    .positive(),

  height: z
    .number()
    .int()
    .positive(),

  caption: z
    .string()
    .trim()
    .max(300, "Caption must not exceed 300 characters."),

  published: z.boolean(),
});

export type GalleryInput = z.infer<
  typeof gallerySchema
>;