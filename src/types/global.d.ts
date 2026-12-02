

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