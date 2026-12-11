import type {
  MediaKind,
  UploadSignature,
  MediaUploadResult,
} from "@/types/media";

export const mediaRules = {
  avatar: {
    maxSize: 2 * 1024 * 1024,
    accept: "image/jpeg,image/png,image/webp,image/gif",
    types: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ],
    description: "JPG, PNG, WebP, GIF · Max 2 MB",
  },

  resume: {
    maxSize: 5 * 1024 * 1024,
    accept: "application/pdf",
    types: ["application/pdf"],
    description: "PDF · Max 5 MB",
  },

  blog: {
    maxSize: 5 * 1024 * 1024,
    accept: "image/jpeg,image/png,image/webp,image/gif",
    types: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ],
    description: "JPG, PNG, WebP, GIF · Max 5 MB",
  },

  gallery: {
    maxSize: 10 * 1024 * 1024,
    accept: "image/jpeg,image/png,image/webp",
    types: ["image/jpeg", "image/png", "image/webp"],
    description: "JPG, PNG or WebP (max 10 MB)",
  },
};

export async function uploadMedia(
  file: File,
  kind: MediaKind,
  onProgress?: (progress: number) => void
): Promise<MediaUploadResult> {
  const rules = mediaRules[kind];

  if (!rules.types.includes(file.type)) {
    throw new Error("Unsupported file type.");
  }

  if (file.size === 0) {
    throw new Error("The selected file is empty.");
  }

  if (file.size > rules.maxSize) {
    throw new Error(
      `File exceeds ${rules.maxSize / 1024 / 1024} MB.`
    );
  }

  const signatureResponse = await fetch(
    "/api/upload/signature",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ kind }),
    }
  );

  if (!signatureResponse.ok) {
    throw new Error("Unable to authorize upload.");
  }

  const data: UploadSignature =
    await signatureResponse.json();

  const formData = new FormData();

  formData.append("file", file);
  formData.append("api_key", data.apiKey);
  formData.append("signature", data.signature);

  for (const [key, value] of Object.entries(data.params)) {
    formData.append(key, String(value));
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${data.cloudName}/image/upload`
    );

    xhr.timeout = 120_000;

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress?.(
          Math.round(
            (event.loaded / event.total) * 100
          )
        );
      }
    };

    xhr.onload = () => {
      try {
        const result = JSON.parse(xhr.responseText);

        if (
          xhr.status < 200 ||
          xhr.status >= 300
        ) {
          reject(
            new Error(
              result.error?.message || "Upload failed."
            )
          );

          return;
        }

        if (
          typeof result.secure_url !== "string" ||
          typeof result.public_id !== "string" ||
          typeof result.format !== "string" ||
          typeof result.bytes !== "number"
        ) {
          reject(new Error("Invalid upload response."));
          return;
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
          bytes: result.bytes,

          width:
            typeof result.width === "number"
              ? result.width
              : undefined,

          height:
            typeof result.height === "number"
              ? result.height
              : undefined,
        });
      } catch {
        reject(new Error("Invalid upload response."));
      }
    };

    xhr.onerror = () =>
      reject(new Error("Network error during upload."));

    xhr.ontimeout = () =>
      reject(new Error("Upload timed out."));

    xhr.onabort = () =>
      reject(new Error("Upload cancelled."));

    xhr.send(formData);
  });
}
