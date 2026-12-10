export type MediaKind =
  | "avatar"
  | "resume"
  | "blog"
  | "gallery";

export type UploadSignature = {
  cloudName: string;
  apiKey: string;
  signature: string;
  params: {
    timestamp: number;
    public_id: string;
    allowed_formats: string;
    overwrite: string;
  };
};

export type MediaUploadResult = {
  url: string;
  publicId: string;
  format: string;
  bytes: number;
  width?: number;
  height?: number;
};
