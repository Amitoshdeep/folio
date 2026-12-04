

export type GithubStats = {
  followers: number | null;
  repos: number | null;
};

export type YoutubeStats = {
  subscribers: number | null;
  videos: number | null;
};

export type GithubContributions = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

export type ContributionDay = {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
  weekday: number;
};

export type ContributionWeek = {
  contributionDays: ContributionDay[];
};

export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export type GithubContributions = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  github?: string;
  website?: string;
  featured: boolean;
};

export type YoutubeVideo = {
  id: string;
  title: string;
  publishedAt: string;
};

export type Blog = {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  publishedAt: string;
  readingTime: number;
  published: boolean;
};

export type BlogPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
};

export type BlogActionState = {
  message?: string;
  errors?: {
    title?: string[];
    slug?: string[];
    description?: string[];
    content?: string[];
    intent?: string[];
  };
};

export type BlogFormProps = {
  action?: (
    state: BlogActionState,
    formData: FormData
  ) => Promise<BlogActionState>;

  initialValues?: {
    title: string;
    slug: string;
    description: string;
    content: string;
  };

  isPublished?: boolean;
};

export type ProjectFields = {
  name: string;
  description: string;
  technologies: string[];
  github: string;
  website: string;
  featured: boolean;
};

export type ProjectActionState = {
  message?: string;
  errors?: Partial<
    Record<keyof ProjectFields, string[]>
  >;
};

export type ProjectStatus =
  | "all"
  | "featured"
  | "regular";

export type ProjectFilters = {
  search?: string;
  status?: ProjectStatus;
  page?: number;
};

export type ProjectPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
};

export type ProfileFields = {
  name: string;
  title: string;
  bio: string;
  avatar: string;
  resume: string;
  socials: {
    platform: string;
    url: string;
  }[];
};

export type ProfileActionState = {
  success?: boolean;
  message?: string;
  errors?: Partial<
    Record<keyof ProfileFields, string[]>
  >;
};

export type MediaKind =
  | "avatar"
  | "resume"
  | "blog";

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
};