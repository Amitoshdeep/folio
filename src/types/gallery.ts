export type GalleryImage = {
  id: string;
  imageUrl: string;
  publicId: string;
  width: number;
  height: number;
  caption: string;
  likes: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GalleryFields = {
  imageUrl: string;
  publicId: string;
  width: number;
  height: number;
  caption: string;
  published: boolean;
};

export type GalleryActionState = {
  message?: string;
  errors?: Partial<
    Record<keyof GalleryFields, string[]>
  >;
};

export type GalleryStatus =
  | "all"
  | "published"
  | "draft";

export type GalleryFilters = {
  status?: GalleryStatus;
  page?: number;
};

export type GalleryPageProps = {
  searchParams: Promise<{
    status?: string | string[];
    page?: string | string[];
  }>;
};

export type GalleryPagination = {
  currentPage: number;
  totalPages: number;
  totalImages: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type GalleryLikeResponse = {
  success: boolean;
  likes?: number;
  message?: string;
};

export type GalleryLikeState = {
  liked: boolean;
  likes: number;
  pending: boolean;
};