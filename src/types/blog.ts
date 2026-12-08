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
