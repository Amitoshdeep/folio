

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

export type Experience = {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  logo?: string;
  website: string;
  startDate: string;
  endDate: string | null;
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