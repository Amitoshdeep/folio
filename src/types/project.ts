export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  github?: string;
  website?: string;
  featured: boolean;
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
