import { z } from "zod";

function isWebUrl(value: string) {
  try {
    const url = new URL(value);

    return (
      ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

function isLocalPath(value: string) {
  return (
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !/[\s\x00-\x1F]/.test(value)
  );
}

const socialSchema = z.object({
  platform: z
    .string()
    .trim()
    .min(1, "Platform is required.")
    .max(30),

  url: z
    .string()
    .trim()
    .min(1, "URL is required.")
    .max(2048)
    .refine(
      (value) =>
        isWebUrl(value) ||
        /^mailto:[^\s@?]+@[^\s@?]+\.[^\s@?]+$/i.test(value),
      "Enter a valid URL or mailto link."
    ),
});

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(100),

  title: z
    .string()
    .trim()
    .min(1, "Professional title is required.")
    .max(150),

  bio: z
    .string()
    .trim()
    .min(1, "Bio is required.")
    .max(2000),

  avatar: z
    .string()
    .trim()
    .max(2048)
    .refine(
      (value) =>
        !value ||
        (
          isLocalPath(value) &&
          /\.(png|jpg|jpeg|webp|avif|gif)$/i.test(value)
        ) ||
        isCloudinaryImage(value),
      "Enter a valid avatar path or Cloudinary image URL."
    ),

  resume: z
    .string()
    .trim()
    .max(2048)
    .refine(
      (value) =>
        !value ||
        isLocalPath(value) ||
        isWebUrl(value),
      "Enter a valid URL or local file path."
    ),

  socials: z
    .array(socialSchema)
    .max(10, "Add a maximum of 10 social links.")
    .refine(
      (socials) => {
        const platforms = socials.map((social) =>
          social.platform.toLowerCase()
        );

        return new Set(platforms).size === platforms.length;
      },
      "Duplicate social platforms are not allowed."
    ),
});

export type ProfileInput = z.infer<typeof profileSchema>;

function isCloudinaryImage(value: string) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;

  if (!cloudName) return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com" &&
      !url.port &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash &&
      url.pathname.startsWith(
        `/${cloudName}/image/upload/`
      ) &&
      /\.(jpg|jpeg|png|webp|gif)$/i.test(url.pathname)
    );
  } catch {
    return false;
  }
}
